// Edit this list to add, update or reorder portfolio projects.
// Projects with an art index use the matching tile in covers.webp.
const projects = [
  {
    "title": "FaceVeil",
    "type": "Multimedia forensics",
    "cat": [
      "AI / ML",
      "Web"
    ],
    "repo": "Faceveil-Deepfake-Detection-",
    "stack": [
      "PyTorch",
      "OpenCV",
      "Transformers"
    ],
    "desc": "A detector that combines texture, frequency and motion to spot deepfakes across 181,132 samples.",
    "story": "A single video frame can look convincing even when its motion gives away an edit. I built three streams to analyze RGB pixels, Fourier transforms and optical flow. A learned gate weighs the streams before a transformer combines them.",
    "result": "I compared single-, dual- and three-stream models on a FaceForensics++ dataset split containing 181,132 samples. The repository includes the training notebook and web interface.",
    "id": "faceveil",
    "art": 0
  },
  {
    "title": "NutriLens",
    "type": "Applied AI · Web app",
    "cat": [
      "AI / ML",
      "Web"
    ],
    "repo": "NutriLens",
    "site": "https://nutrilens-snc1.onrender.com/",
    "stack": [
      "Flask",
      "PyTorch",
      "ViT"
    ],
    "desc": "Upload a photo to identify one of 101 food categories and get a nutrition breakdown.",
    "story": "I connected a Flask upload form to a vision transformer fine-tuned on Food-101. The backend prepares the image, runs the model and looks up nutrition information for the predicted dish.",
    "result": "The app reports calories, macronutrients and more than 15 nutrients. These are reference estimates for the recognized food. The photo alone cannot determine exact serving size or ingredients.",
    "note": "The Render app may take a minute to start.",
    "id": "nutrilens",
    "art": 1
  },
  {
    "title": "CompoGait",
    "type": "Research in progress",
    "cat": [
      "AI / ML"
    ],
    "repo": "major-project",
    "label": "Research overview",
    "stack": [
      "DeepGaitV2",
      "PyTorch",
      "CCGR-Mini"
    ],
    "desc": "A study of how carrying different objects changes gait recognition across 970 identities.",
    "story": "I designed eight experiments that hold out specific combinations of walking conditions. I used 47,579 eligible silhouette sequences from 970 identities and kept people in the training and evaluation sets separate.",
    "result": "The DeepGaitV2 baseline reached 52.19% Rank-1 and 63.75% mAP on the first development protocol. I’m investigating how to correct for the combined effect of carried objects. Independent test evaluation is still pending.",
    "id": "compogait",
    "art": 2
  },
  {
    "title": "ΔFusion",
    "type": "Computer vision",
    "cat": [
      "AI / ML"
    ],
    "repo": "Camouflaged_Object_Detection",
    "stack": [
      "PyTorch",
      "ResNet",
      "Cross-attention"
    ],
    "desc": "A camouflage detector that learns from thermal images and runs on a standard color camera.",
    "story": "When an object blends into its background, heat can provide a clue that color misses. I used paired color and thermal images during training, then trained a predictor to estimate that signal from color alone.",
    "result": "The four training stages use LLVIP, FLIR ADAS v2, VT5000 and COD10K. The final detector takes just an RGB image as input.",
    "id": "deltafusion",
    "art": 3
  },
  {
    "title": "Lost & Found",
    "type": "Android app",
    "cat": [
      "Mobile"
    ],
    "site": "https://play.google.com/store/apps/details?id=com.marwadiuniversity.lostandfound",
    "siteLabel": "Google Play",
    "stack": [
      "Kotlin",
      "Java",
      "Firebase"
    ],
    "desc": "A campus app with 100+ downloads that helps students report and find missing items.",
    "story": "I built the Android client and connected it to Firebase for real-time updates, record storage and image uploads. Students can file a report from their phones and search other reports by category.",
    "result": "The Marwadi University Computer Engineering department lists the app on Google Play, where it has reached 100+ downloads.",
    "id": "lost-and-found",
    "art": 4
  },
  {
    "title": "PersIQ",
    "type": "LLM tooling",
    "cat": [
      "AI / ML"
    ],
    "repo": "persIQ",
    "stack": [
      "Python",
      "Embeddings",
      "LLMs"
    ],
    "desc": "A Python library that flags changes in an AI character’s voice over a conversation.",
    "story": "A character can gradually slip into a generic assistant voice. I built a tool that represents the intended persona and each response with text embeddings, then tracks how well they match over a sliding window.",
    "result": "The scorer helps developers flag changes across turns. The repository includes examples, tests and support for local sentence transformers.",
    "id": "persiq",
    "art": 5
  },
  {
    "title": "Provenance",
    "icon": "layers",
    "cat": [
      "Web"
    ],
    "type": "Full-stack development",
    "repo": "Provenance",
    "stack": [
      "Hyperledger Fabric",
      "Express",
      "Node.js"
    ],
    "desc": "A ledger of research contributions and supervisor reviews.",
    "story": "Researchers submit their work and supervisors approve or reject it. I connected the browser interface to a permissioned Hyperledger Fabric network through an Express API.",
    "result": "The smart contract records contributions and review decisions so teams can trace how a research project developed.",
    "id": "provenance"
  },
  {
    "title": "RadiantRoots",
    "icon": "globe",
    "cat": [
      "Web"
    ],
    "type": "Front-end development",
    "repo": "RadiantRoots-",
    "site": "https://radiantroots.onrender.com/",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "desc": "A responsive, five-page website for a yoga studio.",
    "story": "I designed the site around a visitor choosing a class. Visitors can compare class descriptions, check the weekly schedule and learn about the studio on a phone or desktop.",
    "result": "I built the pages in vanilla JavaScript, HTML and CSS, including a front-end sign-up and login prototype with form validation. I deployed the website on Render.",
    "id": "radiantroots"
  },
  {
    "title": "Autoimmune subtypes",
    "icon": "activity",
    "cat": [
      "AI / ML"
    ],
    "type": "Exploratory data science",
    "repo": "Autoimmune-Disease-Subtype-Discovery-Biomarker-Analysis",
    "stack": [
      "scikit-learn",
      "XGBoost",
      "SHAP"
    ],
    "desc": "Exploring patient clusters and the biomarkers that distinguish them.",
    "story": "I used PCA and K-means to explore patterns in clinical and lab features, then compared Random Forest, XGBoost and SVM models to see how well they could distinguish the groups.",
    "result": "I examined feature importance, SHAP values and differences in biomarker distributions using ANOVA. The groups are exploratory findings and have not been clinically validated.",
    "id": "autoimmune-subtypes"
  },
  {
    "title": "Expense Splitter",
    "icon": "receipt",
    "cat": [
      "Web"
    ],
    "type": "Full-stack development",
    "repo": "EXPENSE_SPLITTER",
    "stack": [
      ".NET 8",
      "MVC",
      "JavaScript"
    ],
    "desc": "A web app for shared expenses, balances and settlements.",
    "story": "I built a group expense tracker where users record who paid for a purchase and which people shared it. The app calculates balances so each person can see what they owe.",
    "result": "I used a .NET MVC structure to separate expense records, balance calculations and the pages for tracking settlements.",
    "id": "expense-splitter"
  },
  {
    "title": "Coders Section",
    "icon": "group",
    "cat": [
      "AI / ML"
    ],
    "type": "Data science",
    "repo": "CODERS_SECTION",
    "stack": [
      "Python",
      "Jupyter",
      "JSON"
    ],
    "desc": "Social recommendations based on mutual connections.",
    "story": "I cleaned raw JSON records and organized them into a network of users and connections. The recommendation pipeline uses shared connections to find people a user may know.",
    "result": "Separate notebooks document the cleaning and recommendation steps alongside the raw and cleaned datasets.",
    "id": "coders-section"
  }
];
