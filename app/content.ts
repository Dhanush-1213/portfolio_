import { albums, type Frame } from './photos'
import { educationHistory, experienceHistory, profile } from './profile'

export const github = 'https://github.com/Dhanush-1213'
export const mail = 'mailto:dhanushk9972@gmail.com'

export type Entry = {
  kind: 'Project' | 'Photo' | 'Journal' | 'Experience'
  slug: string
  title: string
  detail: string
  summary?: string
  frames?: Frame[]
  art?: string
  repo?: string
  sections: [string, string][]
}

export const entries: Entry[] = [
  albums['waterside'],
  albums['after-hours'],
  {kind:'Photo', slug:'side-light', title:'Side light', detail:'Portrait 01', art:'profile.jpg', sections:[]},
  albums['skyline'],
  albums.sunset,
  albums.overhead,
  {
    kind:'Journal', slug:'leakage',
    summary:'How to spot a shortcut in your training data before you trust the score.',
    title:'When the answer hides in the features', detail:'Machine learning',
    sections:[
      ['A suspiciously good feature', 'Imagine training a model to predict a final grade. One column holds the number of marks a student lost. Its name sounds harmless, but subtract it from the maximum and you have the answer. A random split will preserve that shortcut in both training and test data.'],
      ['Trace each input', 'In my kidney disease research at PI Labs, I excluded features derived from eGFR from the training inputs. The broader lesson is to write down how the target was created, then follow the same trail through the feature table. Two columns with different names can carry the same information.'],
      ['A test before training', 'For each feature, ask when it becomes available, who produces it and which other fields are used to calculate it. If the answer depends on something that happens after prediction time, remove it. Then fit preprocessing on the training split alone.'],
      ['Read the difference', 'Compare the reduced model with the original on the same held-out examples. A drop in performance is a clue to investigate. A stable score still leaves one question open. Could a second feature encode the same shortcut?']
    ]
  },
  albums['lines'],
  albums['night-walk'],
  {
    kind:'Journal', slug:'inventory',
    summary:'What happens when two buyers reserve the same item at once?',
    title:'The last item in stock', detail:'Databases',
    sections:[
      ['Two buyers, one item', 'A store has one unit left. Two customers open checkout. Each request reads a quantity of one, passes the availability check and writes a quantity of zero. The stock count looks valid. The store has promised the item twice.'],
      ['Make the write conditional', 'For a single item, put the check inside the update. In PostgreSQL, a statement like UPDATE inventory SET stock = stock - 1 WHERE id = $1 AND stock > 0 RETURNING id gives the application a clear result. A returned row means the reservation succeeded. An empty result means the item was missing or unavailable.'],
      ['Keep the record alongside it', 'Write the reservation record in the same transaction. If that insert fails, roll back the decrement. Give the request a unique identifier so a retry after a network timeout can find the first reservation.'],
      ['Test the invariant', 'Start with one unit and send ten concurrent requests with different identifiers. Count the accepted reservations and check the final stock. Exactly one reservation should exist and stock should be zero. Repeat the winning request with the same identifier and check both values again.']
    ]
  },
  albums.coffee,
  {
    kind:'Experience', slug:'trivitrondigital',
    summary:'Applied AI, full-stack product engineering, and human-centered interfaces in healthcare technology.',
    title:'Trivitrondigital.ai', detail:'AI Engineer Intern · Oct 2026 – Present',
    sections:[
      ['Overview', 'Since October 2026, I have been working as an AI Engineer Intern at Trivitrondigital.ai in Bengaluru, contributing to digital technology solutions in the healthcare domain.'],
      ['Applied AI & Engineering', 'My work spans applied artificial intelligence and machine learning, full-stack application development, and product engineering—connecting intelligent capabilities with responsive, human-centered interfaces.'],
      ['Workflow & Quality', 'I also contribute to workflow optimization, digital automation, technical research, solution exploration, pilot readiness, functional testing, debugging, and iterative software refinement.']
    ]
  },
  {
    kind:'Experience', slug:'pi-labs',
    summary:'Building a research prototype to explain kidney disease risk predictions.',
    title:'PESU Intelligence Lab', detail:'Research intern · Jan – May 2026',
    sections:[
      ['Research internship', 'At PI Labs, PES University, I built a research prototype for chronic kidney disease risk prediction and staging using the UCI CKD dataset.'],
      ['Model comparison', 'I compared XGBoost, LightGBM and a soft-voting ensemble with five-fold cross-validation. I excluded eGFR-derived columns from the inputs to reduce target leakage.'],
      ['Explaining a prediction', 'I used SHAP to explore which inputs mattered across the dataset and LIME to inspect individual predictions. A Streamlit interface brought those views together for the research prototype.']
    ]
  },
  albums.kite,
  albums['golden-dusk'],
  albums['still-flora'],
  albums['grass-and-light'],
  albums['city-transit'],
  albums['after-dark'],
  albums['open-sky'],
  {
    kind: 'Project', slug: 'predictive-maintenance', title: 'Predictive Maintenance',
    detail: 'Machine learning · FastAPI', art: 'signal', repo: 'predictive-maintenance-system',
    sections: [
      ['The question', 'Which machines deserve a closer look? A stream of sensor readings makes it easy to see individual measurements and surprisingly hard to decide what to check first.'],
      ['From readings to a dashboard', 'I used Pandas to prepare industrial sensor data and scikit-learn to train a failure prediction model. A FastAPI endpoint exposes the prediction to a React dashboard, where equipment health and failure risk can be read together.'],
      ['A useful next test', 'I would replay a sequence of readings in time order and count how many alerts an operator would receive before a failure. That gives a practical measure of both warning time and noise.']
    ]
  },
  albums['graduation'],
  {
    kind:'Project', slug:'riderflow', title:'RiderFlow', detail:'Kafka · Redis · Socket.IO', art:'route', repo:'riderflow-distributed-system',
    sections:[
      ['A moving target', 'RiderFlow connects a ride request to a nearby driver. The hard part is that the set of nearby drivers changes while the request is being processed.'],
      ['How the pieces fit', 'I used Redis for geographic lookups, Kafka to move events between services, and Socket.IO to push location updates to the browser. Node.js services handle the dispatch flow.'],
      ['One race worth testing', 'Send two simultaneous requests with only one driver in range. Both searches may find the same person. A reliable dispatch system needs a separate claim step that can succeed only once.']
    ]
  },
  {
    kind:'Project', slug:'leaf', title:'Tomato Leaf Detection', detail:'Computer vision · TensorFlow', art:'leaf', repo:'Tomato-Leaf-Disease-Detection',
    sections:[
      ['Reading a leaf', 'I built an image classifier that takes a photograph of a tomato leaf and predicts a disease category. The pipeline prepares each image for a convolutional network in TensorFlow.'],
      ['What the camera changes', 'A useful stress test is to photograph the same leaf against several backgrounds. Comparing those predictions helps reveal whether the model relies on the leaf itself or on the conditions in which the image was taken.']
    ]
  },
  {
    kind:'Project',slug:'supply-chain',title:'Supply Chain',detail:'React · Express · MySQL',art:'boxes',repo:'supply-chain-management-system',
    sections:[
      ['Following an order', 'I built a web application for inventory, order processing and shipment tracking. The React interface calls an Express API backed by MySQL.'],
      ['Keeping records consistent', 'Processing an order changes multiple records. I grouped related writes in transactions and used role-based access controls to restrict which operations each user can perform.']
    ]
  },
  {
    kind: 'Project', slug: 'ckd-intellicare', title: 'CKD IntelliCare',
    detail: 'XGBoost · LightGBM · Streamlit', art: 'pulse', repo: 'CKD-IntelliCare',
    sections: [
      ['Two questions, two methods', 'I built a research prototype that separates estimating chronic kidney disease risk from calculating a stage. A trained model estimates risk from tabular data. A separate set of rules uses the estimated glomerular filtration rate (eGFR) to assign a stage.'],
      ['Keeping the inputs separate', 'I excluded eGFR and related derived variables from the model inputs to reduce the risk of target leakage. I compared XGBoost and LightGBM using stratified cross-validation.'],
      ['Inspecting results', 'The Streamlit interface accepts a single record or a CSV file. It shows the risk estimate alongside the rule-based output so the two can be examined independently.']
    ]
  },
  {
    kind: 'Project', slug: 'drone-ops', title: 'Drone Ops',
    detail: 'Python · Streamlit · NumPy', art: 'radar', repo: 'drone-ops-ai',
    sections: [
      ['Planning a flight', 'A dispatcher needs a pilot and an aircraft that are both free for the same time slot. I built a dashboard that brings those schedules together with a map of simulated fleet positions.'],
      ['How recommendations work', 'A rule-based assistant routes questions to scheduling functions using keywords. It ranks pilots by location and experience, then checks aircraft availability to suggest an assignment.'],
      ['Catching overlaps', 'The scheduler compares mission windows in pairs and flags a shared pilot or drone booked for overlapping times. The pairwise check is simple to inspect, though its cost grows quadratically with the number of missions.']
    ]
  },
  {
    kind: 'Project', slug: 'robot-sorting', title: 'UR5e Robot Sorter',
    detail: 'Webots · Python · Robotics', art: 'sorter', repo: 'Robotics',
    sections: [
      ['From camera to gripper', 'In this Webots simulation, a conveyor brings red, green and blue boxes to a UR5e arm. The camera identifies the color of each box, and a Python controller chooses its destination crate.'],
      ['Coordinating the motion', 'The arm positions a three-finger Robotiq gripper over the box, closes it, moves to the selected crate and releases the box. It then returns for the next arrival.'],
      ['Separating the scene from the logic', 'The Webots world defines the equipment and the layout. Keeping the controller separate makes it easier to inspect a sorting decision without changing the simulated hardware.']
    ]
  },
  {
    kind: 'Project', slug: 'mini-compiler', title: 'Mini Compiler',
    detail: 'C · Flex · Bison', art: 'syntax', repo: 'Mini-Compiler',
    sections: [
      ['From text to a tree', 'I built a compiler front end for a small C-like language. Flex identifies tokens, and Bison applies grammar rules to construct an abstract syntax tree. A preorder traversal makes the structure visible.'],
      ['Why precedence matters', 'In a + b * c, multiplication belongs below addition in the tree. The compiler can compute b * c into a temporary value before adding a. Parentheses around a + b would change that order.'],
      ['Making the translation visible', 'The intermediate representation records each operation as a row with an operator, two operand slots and a result. Reading these rows makes it possible to follow the translation of arithmetic, comparisons and control flow.']
    ]
  },
  {
    kind: 'Project', slug: 'reservations', title: 'Inventory Reservations',
    detail: 'Next.js · Prisma · Supabase', art: 'stock', repo: 'Inventory-Reservation-System',
    sections: [
      ['A ten-minute checkout window', 'I built a reservation system that lets a shopper hold stock at a specific warehouse while checking out. A pending hold lasts ten minutes and can be confirmed or canceled.'],
      ['The last unit', 'Two requests can read the same available quantity. I used a conditional database update inside a transaction so the stock check and reservation happen together. Only a request that successfully claims the stock can create the hold.'],
      ['Releasing abandoned holds', 'The application checks for expired pending reservations during normal operations and releases the stock. This avoids a separate scheduled worker, with the trade-off that cleanup waits for another request.']
    ]
  },
]

export const about: Entry = {
  kind:'Experience', slug:'about', title:'About me', detail:`${profile.name} · ${profile.headline}`,
  sections:[
    ['Overview', `${profile.intro[0]} ${profile.intro[1]}`],
    ...experienceHistory.map(exp => [`${exp.period} · ${exp.organization}`, `${exp.role}. ${exp.summary}`] as [string, string]),
    ...educationHistory.map(edu => [`${edu.period} · ${edu.institution}`, `${edu.program} · ${edu.location}.`] as [string, string]),
  ]
}
