import fs from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const dataDir = join(__dirname, '..', 'data')
const workshopDataPath = join(dataDir, 'workshopData.js')

// read workshopData.js by removing export const and using eval (since it may not be valid JSON)
let workshopContent = fs.readFileSync(workshopDataPath, 'utf8')
workshopContent = workshopContent.replace('export const moduleWorkshops =', 'return')

// Use new Function to safely parse the JS object
const getWorkshops = new Function(workshopContent)
const moduleWorkshops = getWorkshops()

const courseDataRaw = fs.readFileSync(join(dataDir, 'n8n-course-data.json'), 'utf-8')
const courseData = JSON.parse(courseDataRaw)

const modules = courseData.modules
const updatedWorkshops = moduleWorkshops.map((workshop, index) => {
  const modKey = `module-${index + 1}`
  const modData = modules[modKey]

  if (modData) {
    // Merge missing data from json
    if (modData.core_concepts && modData.core_concepts.length > 0) workshop.concepts = modData.core_concepts
    if (modData.prerequisites && modData.prerequisites.length > 0) workshop.prerequisites = modData.prerequisites
    if (modData.hands_on_labs && modData.hands_on_labs.length > 0) workshop.labs = modData.hands_on_labs
    if (modData.templates && modData.templates.length > 0) workshop.templates = modData.templates
    if (modData.assignments && modData.assignments.length > 0) workshop.assignments = modData.assignments
    if (modData.tips && modData.tips.length > 0) workshop.tips = modData.tips
    if (modData.quiz && modData.quiz.length > 0) workshop.quiz = modData.quiz
  }
  return workshop
})

const fileContent = `export const moduleWorkshops = ${JSON.stringify(updatedWorkshops, null, 4)};\n`
fs.writeFileSync(workshopDataPath, fileContent, 'utf-8')
console.log('Successfully updated workshopData.js')
