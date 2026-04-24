import courseJSON from './n8n-course-data.json'

// Make the module data dynamic by reading from the JSON file.
// Editing the JSON file now updates your course content automatically.
export const moduleWorkshops = Object.values(courseJSON.modules);

// Department-specific assignments keyed by function name, then module key (module-1 … module-10)
export const departmentAssignments = courseJSON.departmentAssignments || {};
