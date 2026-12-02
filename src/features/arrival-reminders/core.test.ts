import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ReminderRepository, reminderOwnerKey, REMINDER_ACTIVE_KEY } from './repository';
import { ReminderController, type ReminderNative } from './controller';
import { executeReminderTask } from './task-executor';
import { getDestination } from '@/features/destinations/catalog';
const pilot = getDestination('pilot-aclc')!;
function setup() {
 const values = new Map<string,string>();
 const storage = { getItem: vi.fn(async(key:string)=>values.get(key)??null), setItem:vi.fn(async(key:string,value:string)=>{values.set(key,value);}) };
 const repo = new ReminderRepository(storage);
 const native:ReminderNative = { available:vi.fn(()=>true), check:vi.fn(async()=>true), request:vi.fn(async()=>true), register:vi.fn(async()=>{}), unregister:vi.fn(async()=>{}), cancel:vi.fn(async()=>{}) };
 const controller = new ReminderController(repo,native);
 const schedule=vi.fn(async()=>{});
 return {values,storage,repo,native,controller,schedule};
}
beforeEach(()=>vi.clearAllMocks());
describe('durable per-destination nearby reminders',()=>{
 it('starts disabled and never prompts on owner restore or resume',async()=>{const x=setup();await x.controller.setPrincipal('guest');await x.controller.refresh();expect(x.native.request).not.toHaveBeenCalled();expect(x.native.register).not.toHaveBeenCalled();expect(x.controller.snapshot.selections).toEqual([]);});
 it('rejects a destination missing bundled coordinates before prompting',async()=>{
  const x=setup();await x.controller.setPrincipal('guest');
  const catalog=await import('@/features/destinations/catalog');
  const supplied=getDestination('D01')!;
  const lookup=vi.spyOn(catalog,'getDestination').mockReturnValueOnce({...supplied,center:undefined,centerApprovalReference:undefined});
  try {
   await x.controller.enable({...supplied,center:pilot.center,centerApprovalReference:'forged'},'en',async()=>true);
   expect(x.native.request).not.toHaveBeenCalled();expect(x.native.register).not.toHaveBeenCalled();expect(x.controller.snapshot.error).toBe('reminders.pointMissing');
  } finally {lookup.mockRestore();}
 });
 it('uses the newly confirmed bundled center rather than a caller supplied coordinate',async()=>{
  const x=setup();await x.controller.setPrincipal('guest');
  const destination=getDestination('D01')!;
  await x.controller.enable({...destination,center:pilot.center,centerApprovalReference:'forged'},'en',async()=>true);
  expect(x.native.register).toHaveBeenCalledOnce();
  expect(vi.mocked(x.native.register).mock.calls[0][0][0]).toMatchObject(destination.center!);
 });
 it('persists consent before registering and bounds regions with a distinct radius',async()=>{const x=setup();await x.controller.setPrincipal('guest');vi.mocked(x.native.register).mockImplementation(async regions=>{expect(JSON.parse(x.values.get(reminderOwnerKey('guest'))!).selections[0].consented).toBe(true);expect(regions).toHaveLength(1);expect(regions[0].radius).toBe(150);});await x.controller.enable(pilot,'en',async()=>true);expect(x.native.register).toHaveBeenCalledOnce();expect(x.controller.snapshot.status).toBe('requested');});
 it('claims once durably before scheduling despite initial Enter, jitter and re-registration',async()=>{const x=setup();await x.controller.setPrincipal('guest');await x.controller.enable(pilot,'ja',async()=>true);const region=vi.mocked(x.native.register).mock.calls.at(-1)![0][0];x.schedule.mockImplementation(async()=>{expect(JSON.parse(x.values.get(reminderOwnerKey('guest'))!).selections[0].claimed).toBe(true);});await Promise.all([1,1,2,1].map(eventType=>executeReminderTask({data:{eventType,region}},x.repo,{schedule:x.schedule,cancel:x.native.cancel,check:x.native.check})));expect(x.schedule).toHaveBeenCalledOnce();await x.controller.refresh();const latest=vi.mocked(x.native.register).mock.calls.at(-1)![0][0];await executeReminderTask({data:{eventType:1,region:latest}},x.repo,{schedule:x.schedule,cancel:x.native.cancel,check:x.native.check});expect(x.schedule).toHaveBeenCalledOnce();});
 it('keeps an ambiguous schedule consumed until a new explicit enable',async()=>{const x=setup();await x.controller.setPrincipal('guest');await x.controller.enable(pilot,'en',async()=>true);const region=vi.mocked(x.native.register).mock.calls.at(-1)![0][0];x.schedule.mockRejectedValueOnce(new Error('native private'));await executeReminderTask({data:{eventType:1,region}},x.repo,{schedule:x.schedule,cancel:x.native.cancel,check:x.native.check});await executeReminderTask({data:{eventType:1,region}},x.repo,{schedule:x.schedule,cancel:x.native.cancel,check:x.native.check});expect(x.schedule).toHaveBeenCalledOnce();});
 it('saves opt-out before cleanup even when permission has been revoked',async()=>{const x=setup();await x.controller.setPrincipal('guest');await x.controller.enable(pilot,'en',async()=>true);vi.mocked(x.native.check).mockResolvedValue(false);vi.mocked(x.native.unregister).mockImplementation(async()=>{expect(JSON.parse(x.values.get(reminderOwnerKey('guest'))!).selections).toEqual([]);});await x.controller.disable(pilot.id);expect(x.native.unregister).toHaveBeenCalled();expect(x.controller.snapshot.selections).toEqual([]);});
 it('fences prior principal callbacks and never transfers guest opt-ins',async()=>{const x=setup();await x.controller.setPrincipal('guest');await x.controller.enable(pilot,'en',async()=>true);const region=vi.mocked(x.native.register).mock.calls.at(-1)![0][0];await x.controller.setPrincipal('account');await executeReminderTask({data:{eventType:1,region}},x.repo,{schedule:x.schedule,cancel:x.native.cancel,check:x.native.check});expect(x.schedule).not.toHaveBeenCalled();expect(x.controller.snapshot.selections).toEqual([]);expect(JSON.parse(x.values.get(REMINDER_ACTIVE_KEY)!)).toBeNull();});
 it('retires late native registration before restoring the next principal',async()=>{const x=setup();await x.controller.setPrincipal('guest');const gate=Promise.withResolvers<void>();vi.mocked(x.native.register).mockImplementationOnce(()=>gate.promise);const enabling=x.controller.enable(pilot,'en',async()=>true);await vi.waitFor(()=>expect(x.native.register).toHaveBeenCalledOnce());const switching=x.controller.setPrincipal('account');gate.resolve();await Promise.all([enabling,switching]);expect(x.native.unregister).toHaveBeenCalled();expect(x.controller.snapshot.principalId).toBe('account');expect(JSON.parse(x.values.get(REMINDER_ACTIVE_KEY)!)).toBeNull();});
 it('keeps one permission owner through Settings and resume, with no hidden prompt retry',async()=>{const x=setup();await x.controller.setPrincipal('guest');const gate=Promise.withResolvers<boolean>();vi.mocked(x.native.request).mockImplementationOnce(()=>gate.promise);const enabling=x.controller.enable(pilot,'en',async()=>true);await vi.waitFor(()=>expect(x.native.request).toHaveBeenCalledOnce());await x.controller.refresh();const duplicate=x.controller.enable(pilot,'en',async()=>true);gate.resolve(false);await Promise.all([enabling,duplicate]);await x.controller.refresh();expect(x.native.request).toHaveBeenCalledOnce();expect(x.native.register).not.toHaveBeenCalled();expect(x.controller.snapshot.error).toBe('reminders.permissions');});
 it('fails closed on storage failure and module absence',async()=>{const x=setup();vi.mocked(x.native.available).mockReturnValue(false);await x.controller.setPrincipal('guest');await x.controller.enable(pilot,'en',async()=>true);expect(x.native.request).not.toHaveBeenCalled();expect(x.controller.snapshot.error).toBe('reminders.unavailable');});
 it('retains stored selections when read fails and never registers',async()=>{const x=setup();x.storage.getItem.mockRejectedValueOnce(new Error('private'));await x.controller.setPrincipal('guest');expect(x.native.register).not.toHaveBeenCalled();expect(x.controller.snapshot.error).toBe('reminders.storageFailed');});
});
it('persists principal retirement even while a previous Settings permission flow is pending',async()=>{const x=setup();await x.controller.setPrincipal('guest');await x.controller.enable(pilot,'en',async()=>true);const gate=Promise.withResolvers<boolean>();vi.mocked(x.native.request).mockImplementationOnce(()=>gate.promise);const enabling=x.controller.enable(pilot,'en',async()=>true);await vi.waitFor(()=>expect(x.native.request).toHaveBeenCalledTimes(2));const switching=x.controller.setPrincipal('account');await vi.waitFor(()=>expect(JSON.parse(x.values.get(REMINDER_ACTIVE_KEY)!)).toBeNull());gate.resolve(true);await Promise.all([enabling,switching]);expect(x.controller.snapshot.principalId).toBe('account');expect(x.controller.snapshot.selections).toHaveLength(0);});
it('persists opt-out while native registration is pending and retires its late Enter',async()=>{const x=setup();await x.controller.setPrincipal('guest');const gate=Promise.withResolvers<void>();vi.mocked(x.native.register).mockImplementationOnce(()=>gate.promise);const enabling=x.controller.enable(pilot,'en',async()=>true);await vi.waitFor(()=>expect(x.native.register).toHaveBeenCalledOnce());const region=vi.mocked(x.native.register).mock.calls.at(-1)![0][0];const disabling=x.controller.disable(pilot.id);await vi.waitFor(()=>expect(JSON.parse(x.values.get(reminderOwnerKey('guest'))!).selections).toEqual([]));await executeReminderTask({data:{eventType:1,region}},x.repo,{schedule:x.schedule,cancel:x.native.cancel,check:x.native.check});expect(x.schedule).not.toHaveBeenCalled();gate.resolve();await Promise.all([enabling,disabling]);expect(x.controller.snapshot.selections).toEqual([]);});
it('cancels a late scheduling result after consent was removed',async()=>{const x=setup();await x.controller.setPrincipal('guest');await x.controller.enable(pilot,'en',async()=>true);const region=vi.mocked(x.native.register).mock.calls.at(-1)![0][0];const gate=Promise.withResolvers<void>();x.schedule.mockImplementationOnce(()=>gate.promise);const task=executeReminderTask({data:{eventType:1,region}},x.repo,{schedule:x.schedule,cancel:x.native.cancel,check:x.native.check});await vi.waitFor(()=>expect(x.schedule).toHaveBeenCalledOnce());await x.controller.disable(pilot.id);vi.mocked(x.native.cancel).mockClear();gate.resolve();await task;expect(x.native.cancel).toHaveBeenCalledOnce();});
it('retires failed task and revoked-permission registration without scheduling',async()=>{const x=setup();const retire=vi.fn(async()=>{});await executeReminderTask({error:{code:'denied'}},x.repo,{schedule:x.schedule,cancel:x.native.cancel,check:x.native.check,retire});expect(retire).toHaveBeenCalledOnce();vi.mocked(x.native.check).mockResolvedValue(false);await executeReminderTask({data:{eventType:1,region:{identifier:'unused'}}},x.repo,{schedule:x.schedule,cancel:x.native.cancel,check:x.native.check,retire});expect(retire).toHaveBeenCalledTimes(2);expect(x.schedule).not.toHaveBeenCalled();});
it('never resets a claimed generation when the controller restores the same principal',async()=>{const x=setup();await x.controller.setPrincipal('guest');await x.controller.enable(pilot,'en',async()=>true);const region=vi.mocked(x.native.register).mock.calls.at(-1)![0][0];await executeReminderTask({data:{eventType:1,region}},x.repo,{schedule:x.schedule,cancel:x.native.cancel,check:x.native.check});await x.controller.setPrincipal(null);await x.controller.setPrincipal('guest');expect(x.controller.snapshot.selections[0].claimed).toBe(true);expect(x.schedule).toHaveBeenCalledOnce();});
it('retires registration after a resume read failure and requires explicit storage recovery',async()=>{const x=setup();await x.controller.setPrincipal('guest');await x.controller.enable(pilot,'en',async()=>true);x.storage.getItem.mockRejectedValueOnce(new Error('private'));await x.controller.refresh();expect(JSON.parse(x.values.get(REMINDER_ACTIVE_KEY)!)).toBeNull();expect(x.controller.snapshot.ready).toBe(false);expect(x.controller.snapshot.error).toBe('reminders.storageFailed');await x.controller.setPrincipal('guest');expect(x.controller.snapshot.ready).toBe(true);expect(x.controller.snapshot.selections).toHaveLength(1);});
it('reports rejected native permission setup through a stable generic code',async()=>{const x=setup();await x.controller.setPrincipal('guest');vi.mocked(x.native.request).mockRejectedValueOnce(new Error('raw system message'));await x.controller.enable(pilot,'en',async()=>true);expect(x.controller.snapshot.error).toBe('reminders.failed');expect(x.controller.snapshot.selections).toEqual([]);});

it('passes the explicit consent locale into the native permission owner',async()=>{
 const x=setup();await x.controller.setPrincipal('guest');const explanation=async()=>true;
 await x.controller.enable(pilot,'ja',explanation);
 expect(x.native.request).toHaveBeenCalledExactlyOnceWith(explanation,expect.any(Function),'ja');
});

it('turns a delivered reminder off, preserves its tap, and issues a fresh generation on enable', async () => {
 const x = setup();
 await x.controller.setPrincipal('guest');
 await x.controller.enable(pilot, 'ja', async () => true);
 const original = x.controller.snapshot.selections[0];
 const region = vi.mocked(x.native.register).mock.lastCall![0][0];
 await executeReminderTask({ data: { eventType: 1, region } }, x.repo, {
  schedule: x.schedule, cancel: x.native.cancel, check: x.native.check,
 });
 await x.controller.refreshSelections();
 expect(x.controller.snapshot).toMatchObject({ status: 'off', selections: [{ claimed: true }] });
 expect(await x.repo.validateTap('guest', pilot.id, original.generation)).toBe(true);
 await x.controller.enable(pilot, 'ko', async () => true);
 expect(x.controller.snapshot.selections).toEqual([
  expect.objectContaining({ claimed: false, locale: 'ko', generation: expect.not.stringMatching(original.generation) }),
 ]);
 expect(await x.repo.validateTap('guest', pilot.id, original.generation)).toBe(false);
});
