export const validateStudent = (form) => {
  let errors = {};
 
  // Name → only alphabets
  if (!/^[A-Za-z ]+$/.test(form.name)) {
    errors.name = "Name should contain only letters";
  }
 
  // Roll Number → alphanumeric
  if (!/^[A-Za-z0-9]+$/.test(form.rollNumber)) {
    errors.rollNumber = "Roll Number must be alphanumeric";
  }
 
  // Course → required
  if (!form.course) {
    errors.course = "Please select a course";
  }
 
  return errors;
};
 