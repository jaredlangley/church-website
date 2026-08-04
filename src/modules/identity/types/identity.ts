export type IdentityRole = 'member' | 'course_leader' | 'administrator';
export type ActionState = {
  status: 'idle' | 'error' | 'success';
  message: string;
  fieldErrors: Partial<Record<string, string>>;
};
export const initialActionState: ActionState = {
  status: 'idle',
  message: '',
  fieldErrors: {},
};
export type ProfileDto = {
  id: string;
  displayName: string;
  firstName: string;
  lastName: string;
  phone: string | null;
  roles: IdentityRole[];
};
