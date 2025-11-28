
export const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;
export const SECRET_KEY = process.env.AES_SECRET_KEY;

export const cookieMaxAge = 60 * 15;
export const MAX_FILE_SIZE = 5000 * 1024;
export const ALLOWED_FILE_TYPES = [
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
];
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png'];

export const Industries = ["ENGINEERING", "TECHNOLOGY", "MEDICINE", "CONSTRUCTION", "OTHERS"] as const
export const Gender = ["MALE", "FEMALE"] as const
export const WorkMode = ["REMOTE", "HYBRID", "ONSITE"] as const
export const Probation = ["ACTIVE", "INACTIVE"] as const
export const Status = ["ACTIVE", "PAID_LEAVE"] as const
export const PaymentType = ["MONTHLY", "HOURLY"] as const


