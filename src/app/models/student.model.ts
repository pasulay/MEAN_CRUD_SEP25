export interface Student {
_id?: string;
firstName: string;
lastName: string;
email: string;
age?: number | null;
course?: string | null;
dateRegistered?: string | Date;
}