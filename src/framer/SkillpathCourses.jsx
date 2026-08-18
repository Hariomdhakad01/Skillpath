import { addPropertyControls, ControlType } from 'framer'
import { CoursesSection } from '../components/Courses'

addPropertyControls(CoursesSection, {
  sectionTitle: {
    type: ControlType.String,
    title: 'Title',
    defaultValue: 'Courses built for momentum',
  },
  accentColor: {
    type: ControlType.Color,
    title: 'Accent',
    defaultValue: '#176B5B',
  },
})

export default CoursesSection
