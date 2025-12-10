//  Email Validation
export const validateEmail = (email: string): boolean => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};



/* Ensures the string contains only alphabetic characters (a-z, A-Z) and spaces.It also checks for a minimum length (e.g., 2 characters).
 */
export const validateName = (name: string): boolean => {
  // Regex: ^[a-zA-Z\s]+$ 
  // ^      - start of the string
  // [a-zA-Z\s]+ - one or more letters (case-insensitive) or spaces
  // $      - end of the string
  const re = /^[a-zA-Z\s]+$/;
  
  // Enforce minimum length of 2 and check regex
  return name.trim().length >= 2 && re.test(name.trim());
};

/*
Ensures the string contains only digits and is a reasonable phone length.
 */
export const validatePhoneNumber = (phone: string): boolean => {
  // Regex: ^\d{10,15}$
  // ^\d+   - one or more digits
  // {10,15} - specifies a length between 10 and 15 digits (common international standard)
   
  
  // Remove spaces or hyphens before testing, or update regex to allow them
  const cleanedPhone = phone.replace(/[\s-]/g, '').replace(/^\+/, '');
  const re = /^\d{10,15}$/;
  
  return re.test(cleanedPhone);
};