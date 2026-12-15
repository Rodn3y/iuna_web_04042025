import type { UseCaseContent, UseCaseId } from "./types"

export const useCasesEn: Record<UseCaseId, UseCaseContent> = {
  "seat-structure": {
    cardTitle: "Weld Seam Inspection for Seat Structures",
    cardTeaser:
      "Every MAG weld seam of a seat frame is inspected automatically. A robot presents the part to a statically mounted camera.",
    metaTitle: "Seat Structure Weld Inspection with AI | IUNA AI",
    metaDescription:
      "Inspect every MAG weld seam on automotive seat frames automatically: static camera, robot handling, AI defect classification. Request a demo.",
    serviceType: "AI weld seam inspection for automotive seat structures",
    h1: "Automated Weld Seam Inspection for Seat Structures",
    intro:
      "Seat structures are among the safety-relevant assemblies in a vehicle. Depending on the variant, a seat frame has dozens of MAG weld seams, and every single one has to hold in a crash. The IUNA Weld Inspector fully automates seat structure weld inspection: every seam is checked and every result is documented, within the cycle time of the line.",
    heroAlt: "Seat structure weld inspection: a robot presents a seat frame to the camera of the IUNA Weld Inspector",
    galleryAlts: [
      "IUNA Weld Inspector user interface with a 3D view of the seat structure and highlighted weld seams",
      "Detail view of a defective weld seam on a seat structure with defect classification",
    ],
    challengeTitle: "The challenge: many seams, little time, high responsibility",
    challenge: [
      "In many plants, seat structures are still checked by random sampling or by visual inspection. This has three weaknesses. First, inspectors get tired, especially with small seams that all look alike. Second, ratings differ from shift to shift. Third, there is no complete documentation, which OEMs increasingly demand.",
      "Destructive tests such as macro sections deliver exact results, but only for individual parts.",
    ],
    solutionTitle: "The solution: static camera, robot handling, AI evaluation",
    solution: [
      "In this application the industrial camera is mounted statically. A handling robot moves the seat structure through all required inspection positions so that every MAG weld seam is captured at the best angle. One image capture takes about 0.5 seconds and can cover several seams at once. We built the inspection cell shown here together with our partner AWL.",
      "The software combines deep learning models with rule-based algorithms. The AI detects and classifies defects such as pores, cracks, burn-through, spatter and asymmetry. The rule-based algorithms measure seam length and width in millimeters and check whether the seam is symmetrical to the part edge. Evaluation follows recognized standards such as ISO 5817 and ISO 6520-1. In regular operation, detection accuracy is typically above 99 percent.",
    ],
    steps: [
      "The seat structure leaves the welding cell and is picked up by the robot.",
      "The robot positions the part in front of the static camera; one image capture takes about 0.5 seconds.",
      "The IUNA AI Server evaluates every seam and returns a result: OK or NG.",
      "The PLC receives the result via PROFINET or EtherNet/IP and rejects defective parts.",
      "In the 3D view of the user interface, the rework operator sees immediately which seam is marked red and why.",
    ],
    benefits: [
      "100% inspection instead of random sampling, for every seam and every part.",
      "Objective, repeatable evaluation regardless of shift and inspector.",
      "Complete documentation per serial number for audits and OEM requirements.",
      "Less rework and fewer complaints, because defects are found right after welding.",
      "Turnkey solution: camera, lighting, server, PLC and, if required, the inspection cell from a single source.",
    ],
    faq: [
      {
        question: "Which welding processes can the Weld Inspector check on seat structures?",
        answer:
          "In this application, MAG weld seams are inspected. The system also supports MIG and further processes such as laser and spot welding.",
      },
      {
        question: "Does the camera have to be mounted statically?",
        answer:
          "No. Besides a static camera with robot handling, robot-mounted cameras and fully static multi-camera setups are possible. We clarify which variant fits during the use case assessment.",
      },
      {
        question: "How long does it take until the system knows new variants?",
        answer:
          "With our in-house IUNA Label Toolkit we train new AI models in minutes instead of days, so new seat variants can be taught quickly.",
      },
      {
        question: "Can the system be integrated into existing equipment?",
        answer: "Yes. We supply the PLC and support PROFINET and EtherNet/IP as well as all major robot brands.",
      },
    ],
    ctaTitle: "You manufacture seat structures and want to check every seam?",
  },

  "cross-car-beam": {
    cardTitle: "Weld Seam Inspection for Cross Car Beams",
    cardTeaser:
      "Around 150 seams per cross car beam, inspected inline and much faster than with laser-based systems.",
    metaTitle: "Cross Car Beam Weld Inspection (CCB) | IUNA AI",
    metaDescription:
      "Inline inspection of every weld seam on cross car beams, faster than laser-based systems. Static or robot-mounted cameras. Request a consultation.",
    serviceType: "AI weld seam inspection for cross car beams",
    h1: "Inline Weld Seam Inspection for Cross Car Beams",
    intro:
      "The cross car beam (CCB) carries the steering column, instrument panel, airbags and HVAC module. It consists of tubes, brackets and consoles joined by 100 to 200 short weld seams, typically around 150. Cross car beam weld inspection therefore has a direct impact on safety and fit in the vehicle interior. IUNA AI inspects these seams fully automatically and inline, much faster than laser-based inspection systems.",
    heroAlt: "Cross car beam weld inspection: a robot-mounted camera inspects the weld seams of a CCB",
    galleryAlts: [
      "Rendering of cross car beam weld inspection with an industrial robot and camera",
      "Interface connection of the IUNA Weld Inspector to the customer PLC with a robot-mounted camera",
    ],
    challengeTitle: "The challenge: complex geometry and short cycle times",
    challenge: [
      "Cross car beams are bulky parts with seams at many angles and on many levels. Laser-based inspection systems have to trace every seam, which takes a lot of time, often more than the cycle time of a high-volume line allows.",
      "The result is random sampling, offline inspection stations or manual visual checks with all the known drawbacks: fluctuating quality, fatigue and missing documentation.",
    ],
    solutionTitle: "The solution: camera-based inspection with a rotating fixture",
    solution: [
      "The IUNA Weld Inspector works with industrial cameras instead of laser lines. One capture takes about 0.5 seconds and records one or several seams completely instead of scanning them line by line. Inspection time is therefore made up of the captures and, with robots, the travel between them.",
      "With around 150 seams per part, the cell concept determines the cycle time. Two concepts have proven themselves in practice, both using a 360-degree rotating drum that turns the cross car beam around its longitudinal axis. In the first concept, two robots each guide a camera and approach the seams in parallel. In the second concept, a static camera array of many fixed cameras captures all seams while the drum rotates, without any robot.",
      "The AI detects defects such as pores, cracks, lack of fusion, burn-through and spatter and classifies them according to ISO 6520-1. In addition, the position and length of every seam are measured against the specification, so a missing or too short seam is noticed immediately. In regular operation, detection accuracy is typically above 99 percent.",
    ],
    steps: [
      "The cross car beam leaves the welding station and reaches the inspection position.",
      "The drum rotates the part through 360 degrees while two robots with cameras or a static camera array capture all seams.",
      "The IUNA AI Server evaluates the images in near real time.",
      "The result is sent to the PLC and NG parts are rejected.",
      "The user interface shows the defect with image, position and defect class for fast rework.",
    ],
    benefits: [
      "Much shorter inspection times than laser inspection: about 0.5 seconds per capture, often with several seams in one image.",
      "Complete inline inspection instead of random sampling.",
      "Two proven cell concepts: rotating drum with two robots or rotating drum with a static camera array.",
      "Traceable inspection reports per part with one click.",
      "Optimized for high-volume automotive production.",
    ],
    faq: [
      {
        question: "Why is a camera faster than a laser sensor?",
        answer:
          "A laser sensor scans a seam line by line. A camera captures the whole seam in a single image, often even several seams at once. With many short seams, as on a cross car beam, this saves a lot of time.",
      },
      {
        question: "Can the system also inspect aluminum cross car beams?",
        answer:
          "Evaluation depends on the material, for example steel according to ISO 5817 and aluminum according to ISO 10042.",
      },
      {
        question: "What happens to a part that is detected as defective?",
        answer:
          "The PLC receives the result immediately. The part is rejected and the rework operator sees in the 3D view which seam is affected.",
      },
      {
        question: "Do we need new equipment for this?",
        answer:
          "No. The camera can be mounted on an existing robot or integrated into an existing station. On request we supply the complete inspection cell.",
      },
    ],
    ctaTitle: "Is laser inspection slowing down your line?",
  },

  "bumper-beam": {
    cardTitle: "Weld Seam Inspection for Bumper Beams",
    cardTeaser:
      "Crash-relevant seams on the bumper beam and crash boxes are inspected 100%, with static or robot-mounted cameras.",
    metaTitle: "Bumper Beam Weld Inspection with AI | IUNA AI",
    metaDescription:
      "Inspect every weld seam on bumper beams and crash boxes automatically, with static or robot-mounted cameras and AI. Request a consultation.",
    serviceType: "AI weld seam inspection for bumper beams",
    h1: "Automated Weld Seam Inspection for Bumper Beams",
    intro:
      "The bumper beam is the first component to absorb energy in a frontal or rear impact. Together with the crash boxes it channels the forces into the vehicle body. If the weld seams between the beam, crash boxes and mounting plates fail, the entire crash management system fails. The IUNA Weld Inspector performs bumper beam weld inspection fully automatically and documents every part.",
    heroAlt: "Bumper beam weld inspection: schematic view with static cameras above the bumper beam and crash boxes",
    galleryAlts: [
      "Measurement of a weld seam in millimeters by the IUNA Weld Inspector",
      "Interface connection of the IUNA Weld Inspector to the customer PLC with a static camera setup",
    ],
    challengeTitle: "The challenge: crash-relevant seams on curved parts",
    challenge: [
      "Bumper beams are long and curved and have seams at both ends at different angles. A single camera cannot see all seams. Manual visual inspection is possible, but error-prone at high volumes and with changing variants.",
      "Destructive testing only covers samples, although every part is crash-relevant.",
    ],
    solutionTitle: "The solution: static or robot-mounted cameras with AI evaluation",
    solution: [
      "As with cross car beams, two setups are possible. In the static setup, several fixed cameras capture all seams at the same time. This is the fastest variant and is often preferred in series production. In the robot-mounted setup, a camera on the robot arm approaches the inspection positions on the clamped beam, which is more flexible with many variants.",
      "A rotating drum as used for cross car beams is usually not required for bumper beams, because the seams are visible from just a few sides.",
      "The AI detects and classifies defects such as pores, cracks, lack of fusion, burn-through and spatter. Rule-based algorithms check the length and position of every seam in millimeters. In regular operation, detection accuracy is typically above 99 percent.",
    ],
    steps: [
      "The bumper beam leaves the welding cell and is clamped in the inspection fixture.",
      "Static cameras or a robot-mounted camera capture all seams; each capture takes about 0.5 seconds.",
      "The IUNA AI Server rates every seam as OK or NG.",
      "The PLC receives the result and rejects NG parts.",
      "The 3D view shows the rework operator exactly which seam is affected.",
    ],
    benefits: [
      "100% inspection of all crash-relevant seams instead of random sampling.",
      "Setup to suit your needs: static cameras for the shortest cycle time or a robot-mounted camera for high variant diversity.",
      "Evaluation according to ISO 5817 for steel or ISO 10042 for aluminum.",
      "Complete documentation per part for OEM audits.",
      "Turnkey with camera, lighting, server, PLC and, if required, the inspection cell.",
    ],
    faq: [
      {
        question: "Are the seams on the crash boxes inspected as well?",
        answer:
          "All seams that are visible to the cameras are inspected, typically between the beam, crash boxes and mounting plates. Which seams are covered in detail is defined in the use case assessment.",
      },
      {
        question: "Does the inspection work for aluminum bumper beams?",
        answer:
          "Evaluation depends on the material: steel is rated according to ISO 5817, aluminum according to ISO 10042.",
      },
      {
        question: "Can one cell inspect several variants?",
        answer: "Yes. The variant is passed on by the PLC and the system loads the matching inspection program.",
      },
      {
        question: "Do we need a robot for the inspection?",
        answer:
          "No. With static cameras the inspection works without a robot. If a robot is available or desired, the camera can be mounted on it. We support all major robot brands.",
      },
    ],
    ctaTitle: "You manufacture bumper beams and want to secure every seam?",
  },

  "excavator-cab": {
    cardTitle: "Weld Seam Inspection for Excavator Cabs",
    cardTeaser:
      "Around 600 MAG weld seams per cab, each approached by a robot and inspected. Already implemented at one of the world's largest manufacturers.",
    metaTitle: "Excavator Cab Weld Inspection | IUNA AI",
    metaDescription:
      "Automatically inspect and document around 600 MAG weld seams on cabs for construction and agricultural machinery, with cameras and AI. Request a consultation.",
    serviceType: "Weld seam inspection of operator cabs for construction machinery with AI vision",
    h1: "Automated weld seam inspection for excavator cabs",
    intro:
      "The cab of an excavator protects the operator if the machine rolls over or material falls onto it. Its welded steel frame therefore has to hold, and it consists of several hundred MAG weld seams. The IUNA Weld Inspector inspects these seams automatically, evaluates every single one and documents the result per cab. We have already implemented cab projects at one of the world's largest manufacturers.",
    heroAlt:
      "Excavator cab weld inspection: schematic of a cab frame with a robot-guided camera and marked weld seams",
    galleryAlts: [
      "Interface connection of the IUNA Weld Inspector to the customer PLC with a robot-mounted camera",
      "Measurement of a weld seam in millimetres by the IUNA Weld Inspector",
    ],
    challengeTitle: "The challenge: hundreds of seams on one large assembly",
    challenge: [
      "A cab is large, spatially complex and has seams on all sides, inside and outside. With around 600 seams per cab, a complete visual inspection by operators is hard to sustain: it takes long, it is tiring, and individual seams are easily overlooked.",
      "At the same time the requirements are high. Cabs have to pass roll-over and falling-object tests (ROPS and FOPS), and manufacturers want proof that every seam has been inspected.",
    ],
    solutionTitle: "The solution: a robot approaches every seam, AI evaluates it",
    solution: [
      "For cabs, a robot guides the camera. Cycle time is usually less critical here than in automotive production, so the robot can approach every seam individually and from the best viewing angle. The result is a very precise inspection of every single seam that is still considerably faster than a laser-based inspection system. One image capture takes around 0.5 seconds.",
      "The AI detects and classifies defects such as pores, cracks, burn-through and spatter. Rule-based algorithms check that every seam is present and measure its length and position in millimetres. In regular operation, detection accuracy is typically above 99 percent.",
      "The principle is not limited to excavators. It applies equally to cabs of wheel loaders, tractors and other construction and agricultural machinery, and to similar large welded assemblies.",
    ],
    steps: [
      "The welded cab enters the inspection station and is positioned.",
      "The robot moves the camera to every seam, each capture takes around 0.5 seconds.",
      "The IUNA AI server evaluates each of the roughly 600 seams as OK or NG.",
      "The result is sent to the PLC and stored per cab.",
      "The 3D view shows the rework operator which seams are affected and why.",
    ],
    benefits: [
      "100% inspection of all seams, even with several hundred seams per part.",
      "No more overlooked or missing seams on safety-relevant structures.",
      "Complete documentation per cab as proof for customers and auditors.",
      "Very precise inspection of every seam, yet considerably faster than laser-based systems.",
      "Experience from cab projects at one of the world's largest manufacturers.",
    ],
    faq: [
      {
        question: "How many weld seams can be inspected on a cab?",
        answer:
          "In implemented projects, around 600 MAG weld seams per cab are inspected. The number of seams is not limited; it only determines the number of image captures and therefore the inspection time.",
      },
      {
        question: "Does the inspection also work for other cabs and large welded assemblies?",
        answer:
          "Yes. The system is suitable for cabs of excavators, wheel loaders and tractors as well as for other large welded steel assemblies such as frames and booms.",
      },
      {
        question: "How long does the inspection of a cab take?",
        answer:
          "The inspection time is the robot's travel time plus around 0.5 seconds per image capture. Because cycle time is usually less critical for cabs than in automotive production, we approach every seam very precisely and are still considerably faster than a laser system.",
      },
      {
        question: "How many parts does the AI need for training?",
        answer: 
          "Our foundation model detects most irregularities on your parts right away, without any training. For customer-specific training we recommend, where possible, about 10 real welds with defects per relevant defect class. The more, the better.",
      },
    ],
    ctaTitle: "You manufacture cabs or large welded assemblies?",
  },

  "body-in-white": {
    cardTitle: "Weld Seam Inspection on Vehicle Bodies",
    cardTeaser:
      "Presence, length and defects of every seam are checked automatically across several stations, in series production with more than 200 cameras.",
    metaTitle: "Body in White Weld Inspection with AI | IUNA AI",
    metaDescription:
      "Detect pores, cracks and burn-through on the body in white automatically, across several stations, for MIG and MAG. Reference: more than 200 cameras at Audi.",
    serviceType: "AI weld seam inspection in the body shop",
    h1: "AI Weld Seam Inspection for Body in White",
    intro:
      "A body in white contains hundreds of joints, including many MIG and MAG weld seams on load-bearing structures. Without inspection, defects such as pores, cracks or burn-through often remain undetected until the vehicle reaches the customer. The IUNA Weld Inspector automates body in white weld inspection across several stations. It checks whether every seam is present, whether it has the correct length and whether there are weld defects.",
    heroAlt: "Body in white weld inspection: camera system inspects the weld seams of a vehicle body in a light tunnel",
    galleryAlts: [
      "IUNA Auto Scanner in the body shop: user interface with body views in front of the light tunnel",
      "Automatic detection of a weld seam by the IUNA software",
    ],
    challengeTitle: "The challenge: ensuring quality across the entire body",
    challenge: [
      "In the body shop, seams are welded at different stations, from the underbody to the side panels. Complete manual visual inspection on a moving line is hardly possible.",
      "Defects that are found late cause expensive rework or, in the worst case, recalls. At the same time, OEM quality requirements call for documented inspection.",
    ],
    solutionTitle: "The solution: inspection at every relevant station",
    solution: [
      "IUNA AI helped build automated body inspection as a development partner of Audi AG, from the first Auto Scanner to today's version in the body shop. In this project, more than 200 industrial cameras are in use in total, spread across several stations in the production process. Every single seam is inspected where it is produced. Cameras are mounted statically or guided by a robot.",
      "The software checks three things: seam presence, seam length and weld defects such as pores, cracks and burn-through. MIG and MAG processes are supported. Defects are detected automatically and classified by type. In regular operation, detection accuracy is typically above 99 percent.",
    ],
    reference: {
      lead: "Our camera partner Basler describes the project in detail:",
      label: "Basler customer story: weld seam inspection with more than 200 cameras",
      url: "https://www.baslerweb.com/en/use-cases/iuna-ai-systems/",
    },
    steps: [
      "The body reaches an inspection station, for example a light tunnel.",
      "The cameras of the station capture the defined seams.",
      "The AI evaluates every seam and compares it with the target position and target length.",
      "Results are sent to the control system and to the quality database.",
      "Operators see in the user interface which seam needs rework and where.",
    ],
    benefits: [
      "Complete inspection of the entire body instead of individual samples.",
      "Defects are detected at the station where they occur, not at the end of the line.",
      "Uniform evaluation according to ISO 5817 and ISO 17637 across all shifts.",
      "Documentation per vehicle for audits and traceability.",
      "Proven in series production at a premium OEM with more than 200 cameras.",
    ],
    faq: [
      {
        question: "Can the Weld Inspector also check spot welds?",
        answer:
          "Yes. The system detects missing or incorrectly positioned spot welds and evaluates electrode indentations and spatter.",
      },
      {
        question: "How many stations are needed?",
        answer:
          "That depends on where the critical seams are produced. We define the stations together during the use case assessment.",
      },
      {
        question: "Are brazed seams inspected as well?",
        answer: "Yes, brazed joints, for example on tailgates, are evaluated according to ISO 18279.",
      },
    ],
    ctaTitle: "Want to find weld defects in the body shop earlier?",
  },

  "spot-weld": {
    cardTitle: "Spot Weld Inspection",
    cardTeaser:
      "Presence, position and distances of every spot weld are inspected 100 % with cameras. Already in series production at one of the world's largest car makers.",
    metaTitle: "Spot Weld Inspection with Camera and AI | IUNA AI",
    metaDescription:
      "Inspect resistance spot welds automatically: presence, position, edge distance and spacing of every spot weld according to the OEM test specification.",
    serviceType: "Optical inspection of resistance spot welds with AI machine vision",
    h1: "Automated spot weld inspection",
    intro:
      "In the body shop, thousands of spot welds hold the sheet metal parts together. If a spot weld is missing or sits too close to the edge, the joint is weaker than designed. The IUNA Weld Inspector inspects spot welds with cameras directly in the line: is every spot weld present, is it in the right place and are the distances correct? We already inspect spot welds in series production at one of the world's largest car makers.",
    heroAlt:
      "Spot weld inspection: schematic with static cameras above a sheet metal part, spot welds marked as OK and NG",
    galleryAlts: [],
    challengeTitle: "The challenge: many spot welds, little time, random checks only",
    challenge: [
      "A single sheet metal part often carries well over a hundred spot welds. The test specifications of the car makers require every spot weld to be present, to sit at the position given in the drawing and to keep minimum distances to the sheet edge, to the radius and to the neighbouring spot weld.",
      "In practice, operators check this by eye and with templates, usually on random samples only. A spot weld that is missing after a cap change, a program change or a gun fault is sometimes only noticed many parts later.",
    ],
    solutionTitle: "The solution: cameras find and measure every spot weld",
    solution: [
      "Cameras capture all flanges of the part. The AI finds the electrode indentation of every spot weld in the image, even with changing reflections, oil or zinc coating. Rule-based algorithms then compare number and position with the specified state and measure the distances to the edge, to the radius and to the neighbouring spot weld.",
      "Depending on the part and the cycle time, the inspection works with fixed cameras or with a camera on a robot. We take the limit values from your test specification or drawing.",
      "Camera inspection evaluates the external features. You still prove the strength of the joint with chisel or ultrasonic tests, but in a more targeted way, because every part has already been checked completely for presence and position.",
    ],
    steps: [
      "The part leaves the welding station and sits in the fixture or on the gripper.",
      "Static cameras or a robot-guided camera capture all flanges with spot welds.",
      "The IUNA AI server finds every spot weld and checks presence, position and distances.",
      "The PLC receives an OK or NG result per part and rejects NG parts.",
      "The user interface shows which spot weld is affected and why.",
    ],
    benefits: [
      "100 % inspection of all visible spot welds instead of random samples.",
      "Missing or misplaced spot welds are noticed on the first affected part, not in the audit.",
      "Inspection according to the external quality features of your OEM test specification.",
      "Image and result of every spot weld are documented per part.",
      "Turnkey with camera, lighting, server and PLC connection.",
    ],
    faq: [
      {
        question: "Can a camera check the strength of a spot weld?",
        answer:
          "No. Nugget diameter and strength are inside the joint and are still proven by chisel test, ultrasonic test or destructive test. The camera checks the external features on every part: presence, position and distances.",
      },
      {
        question: "Which standard is the inspection based on?",
        answer:
          "Spot welds are usually covered by the car makers' own test specifications. We set up the inspection according to the specification that applies to your part and take the limit values from it.",
      },
      {
        question: "How many spot welds can the system inspect per part?",
        answer:
          "There is no fixed upper limit. One image usually covers several spot welds at once. How many cameras or robot positions are needed depends on part size, accessibility and cycle time.",
      },
      {
        question: "Does it work on galvanised or oiled sheet metal?",
        answer:
          "Yes. The AI is trained on different surfaces. What matters is that the electrode indentation is visible at the surface and not covered by sealant or other parts.",
      },
      {
        question: "Is there a reference?",
        answer:
          "Yes. We already inspect spot welds in series production at one of the world's largest car makers. Project details are confidential.",
      },
    ],
    ctaTitle: "Want to secure every single spot weld?",
  },

  "presence-check": {
    cardTitle: "Presence Check in Assembly",
    cardTeaser: "Nuts, bolts, studs, clips and holes are verified in a single inspection cycle.",
    metaTitle: "Presence Check with Machine Vision | IUNA AI",
    metaDescription:
      "Verify nuts, bolts, studs, clips and holes in one inspection cycle. AI camera system for the production line. Request a demo.",
    serviceType: "Presence check with AI machine vision",
    h1: "Presence Check in Assembly with AI Machine Vision",
    intro:
      "A missing nut, a forgotten clip or a bolt that was never set: assembly errors like these are small, but expensive when they are only noticed at the customer. The IUNA AI presence check uses machine vision to verify automatically that all required components are installed. Nuts, bolts, studs, clips and holes are checked in the same inspection cycle, directly in the line.",
    heroAlt: "Presence check with machine vision: a camera verifies that all components are present on a part",
    galleryAlts: ["Presence check of small components on a part with the IUNA Assembly Inspector"],
    challengeTitle: "The challenge: many features, many variants",
    challenge: [
      "Modern assemblies have dozens of small parts, and with every vehicle variant the set of required parts changes.",
      "Classic rule-based machine vision quickly reaches its limits here: reflections, changing surfaces and position tolerances lead to false alarms or missed defects. Manual checking is hardly reliable at high volumes.",
    ],
    solutionTitle: "The solution: AI models trained on your parts",
    solution: [
      "The IUNA Assembly Inspector combines high-resolution industrial cameras with AI models that we train individually on your parts. The system learns what a correctly installed part looks like and reliably detects when something is missing or misplaced.",
      "Several features are checked in a single image. Thanks to multi-GPU processing the system also meets short cycle times.",
    ],
    steps: [
      "The part reaches the inspection position and the camera is triggered.",
      "The AI checks all defined features at the same time.",
      "The OK or NOK result is sent to the PLC.",
      "The user interface marks missing parts directly in the image.",
      "New variants are added by configuration, without new hardware.",
    ],
    benefits: [
      "Prevents costly assembly errors, rework and complaints.",
      "Checks many features in one cycle instead of one after another.",
      "Robust against reflections and tolerances thanks to AI instead of rigid rules.",
      "Adaptable to new parts and assembly configurations.",
      "Easy integration via PROFINET or EtherNet/IP.",
    ],
    examples:
      "In body and component manufacturing, the presence check verifies, for example, that all press-in nuts and weld studs are set on a sheet metal part. In assembly it checks clips on trim parts, plugs in holes or screws on brackets. Holes themselves can be checked too: is the hole there, is it clear and is it in the right place?",
    faq: [
      {
        question: "Which parts can the presence check detect?",
        answer:
          "Typical features are nuts, bolts, studs, clips, holes, plugs and connectors. In principle, any visible feature can be checked.",
      },
      {
        question: "How many images do you need for training?",
        answer:
          "That depends on the application. In most cases around 10 good parts (OK) and 10 defective parts (NG) are enough to get started.",
      },
      {
        question: "Can one station check several variants?",
        answer:
          "Yes. The variant is passed on by the PLC or via a code, and the system then checks the matching features.",
      },
      {
        question: "How is this different from classic machine vision?",
        answer:
          "Classic systems work with fixed thresholds. The AI learns from examples and remains stable under changing conditions.",
      },
    ],
    ctaTitle: "Want to stop assembly errors before shipping?",
  },

  ocr: {
    cardTitle: "Industrial OCR",
    cardTeaser:
      "Date codes, serial numbers and part identifiers are read reliably, even when laser-etched or dot-peened.",
    metaTitle: "Industrial OCR: Read Codes Reliably | IUNA AI",
    metaDescription:
      "Read date codes, serial numbers and part identifiers, even with laser etching and dot peen marking. For complete traceability.",
    serviceType: "Industrial OCR and code reading with AI machine vision",
    h1: "Industrial OCR for Complete Traceability",
    intro:
      "Date codes, serial numbers and part identifiers are the basis of traceability in manufacturing. If they are read incorrectly or not captured at all, the proof is missing when a complaint comes in. The industrial OCR system from IUNA AI reads and verifies plain text and codes on parts automatically, even on difficult surfaces.",
    heroAlt: "Industrial OCR: the IUNA system reads a serial number and date code on a part",
    galleryAlts: [],
    challengeTitle: "The challenge: markings that are hard to read",
    challenge: [
      "Industrial markings are rarely printed cleanly. Laser etching on metal, dot peen marking with low contrast and dirty or curved surfaces quickly push standard OCR to its limits.",
      "Typing codes in by hand is error-prone and takes time.",
    ],
    solutionTitle: "The solution: AI OCR for industrial markings",
    solution: [
      "The IUNA Assembly Inspector uses AI models trained on industrial fonts and surfaces. It handles different fonts, sizes and marking methods such as laser etching, dot peen and printing.",
      "It also reads QR codes, Data Matrix codes and barcodes. The results are compared with target values, so a wrong part is noticed immediately.",
    ],
    steps: [
      "The camera captures the marking on the part.",
      "The AI reads text and codes.",
      "The system checks format and content against the specification, for example the expected part number.",
      "The result is sent to the PLC and, if required, to the MES or ERP system.",
      "Every part is thereby clearly documented.",
    ],
    benefits: [
      "Complete traceability from the part to the batch.",
      "Mix-ups are detected before a wrong part is installed.",
      "No more manual typing.",
      "Works on metal, plastic and labels.",
      "Connection to MES and ERP systems.",
    ],
    examples:
      "At automotive suppliers, the system reads date codes on castings, serial numbers on seat and structural parts or part numbers on wiring harness labels. Before assembly it ensures that the correct part variant is installed. After assembly it links the serial numbers of all components to the assembly. In the event of a complaint, this makes it possible to narrow down exactly which parts are affected instead of recalling entire production days.",
    faq: [
      {
        question: "Can the system read dot-peened characters?",
        answer: "Yes. Dot peen, laser etching and printing are supported.",
      },
      {
        question: "Does the system read codes as well?",
        answer: "Yes, QR codes, Data Matrix codes and barcodes, including a check of readability.",
      },
      {
        question: "What happens if a code is illegible?",
        answer: "The part is reported as NOK and can be checked manually.",
      },
      {
        question: "Can OCR be combined with other inspections?",
        answer: "Yes. A presence check, for example, can run in the same station.",
      },
    ],
    ctaTitle: "Need reliable traceability?",
  },

  "dimensional-measurement": {
    cardTitle: "Optical Dimensional Measurement Inline",
    cardTeaser:
      "Critical dimensions are checked against the CAD specification with sub-millimeter accuracy, on every part.",
    metaTitle: "Optical Dimensional Measurement Inline | IUNA AI",
    metaDescription:
      "Check critical dimensions against CAD with sub-millimeter accuracy, directly in the line, with a measurement report per part. Request a consultation.",
    serviceType: "Optical dimensional measurement with computer vision",
    h1: "Optical Dimensional Measurement Directly in the Production Line",
    intro:
      "When holes, distances or angles are off, parts do not fit together in assembly. This is usually noticed late, often only at the customer. Optical dimensional measurement from IUNA AI measures critical dimensions directly in the line and compares them with the CAD specification, with sub-millimeter accuracy.",
    heroAlt: "Optical dimensional measurement: a camera measures a part with a scale overlay",
    galleryAlts: [
      "Rendering of optical dimensional measurement with a measuring scale on the part",
      "Measurement of a weld seam in millimeters",
    ],
    challengeTitle: "The challenge: measuring without slowing down the line",
    challenge: [
      "Coordinate measuring machines are accurate, but slow, and they sit in the measuring room. That is why only samples are checked. Deviations that arise between two samples, for example due to tool wear or shifted fixtures, remain undetected for a long time.",
      "Manual gauges are fast, but do not provide measured values for process control.",
    ],
    solutionTitle: "The solution: computer vision with CAD comparison",
    solution: [
      "The IUNA Assembly Inspector uses high-resolution industrial cameras and advanced computer vision to determine dimensions directly on the part. It measures hole distances, diameters, angles and gaps as well as dimensional and positional tolerances.",
      "Several dimensions are captured at the same time. Deviations from the CAD specification are detected immediately and documented in the measurement report.",
    ],
    steps: [
      "The part is captured in the line in a defined position.",
      "The software measures all defined features at the same time.",
      "The measured values are compared with the tolerances from the CAD specification.",
      "The result is sent to the PLC and parts outside tolerance are rejected.",
      "All measured values flow into a measurement report for quality assurance.",
    ],
    benefits: [
      "100% measurement in the line instead of sampling in the measuring room.",
      "Early detection of process drift before scrap is produced.",
      "Measured values instead of just OK/NG, as a basis for SPC and process optimization.",
      "Comprehensive measurement reports for customers and audits.",
      "Suitable for body panels, structural parts and complex components.",
    ],
    examples:
      "Typical tasks are checking the position of holes in sheet metal parts, measuring distances between mounting points on structural parts or checking gap dimensions on assemblies. The system also measures the dimensions of weld seams themselves, such as length and width in millimeters, in that case with the Weld Inspector.",
    faq: [
      {
        question: "How accurately does the system measure?",
        answer:
          "Critical dimensions are measured with sub-millimeter accuracy. The exact accuracy depends on part size and camera.",
      },
      {
        question: "Does this replace the coordinate measuring machine?",
        answer:
          "Not completely. Optical dimensional measurement complements the CMM: it checks every part in the line, while the CMM remains for first article inspection and detailed analyses.",
      },
      {
        question: "Do you need CAD data?",
        answer: "Yes, nominal dimensions and tolerances ideally come directly from the CAD or drawing data.",
      },
      {
        question: "Can measured values be exported?",
        answer: "Yes, measurement reports can be saved and transferred to quality systems.",
      },
    ],
    ctaTitle: "Want to measure every part instead of samples?",
  },

  "assembly-verification": {
    cardTitle: "AI Assembly Verification",
    cardTeaser:
      "The system checks whether assemblies are complete, correctly positioned and properly connected, including cables and hoses.",
    metaTitle: "AI Assembly Verification Vision System | IUNA AI",
    metaDescription:
      "Verify that assemblies are complete, correctly positioned and properly connected, including cable and hose routing. Request a demo.",
    serviceType: "Assembly verification with AI machine vision",
    h1: "AI Assembly Verification: Check Assemblies Automatically",
    intro:
      "Complex assemblies consist of many parts, lines and connectors. A part can be present but rotated, and a cable can be plugged in correctly but routed the wrong way. AI assembly verification from IUNA AI therefore checks not only whether parts are there, but also whether they are correctly positioned, oriented and connected.",
    heroAlt: "AI assembly verification: a cross car beam assembly as an example of automatic verification",
    galleryAlts: [],
    challengeTitle: "The challenge: errors you do not see at first glance",
    challenge: [
      "Assembly errors such as mixed-up variants, incorrectly routed hoses or connectors that are not latched are hard for operators to spot within the cycle time.",
      "They lead to malfunctions, noise or failures in the field. With growing variant diversity, the risk keeps increasing.",
    ],
    solutionTitle: "The solution: AI-based verification of the entire assembly",
    solution: [
      "The IUNA Assembly Inspector compares every assembly with its target state. The AI checks the presence, position and orientation of every part as well as the routing of cables and hoses.",
      "An example from practice: in wheel and tire assembly for OEMs, the system compares the color and shape of the valve and valve cap with the target value from the database. Wrong combinations are detected before delivery.",
    ],
    steps: [
      "The finished assembly reaches the inspection station.",
      "One or more cameras capture the assembly.",
      "The AI checks all features against the target state of the respective variant.",
      "The result is sent to the PLC and deviations are marked in the image.",
      "The operator corrects the specific issue instead of searching the whole assembly.",
    ],
    benefits: [
      "Fewer malfunctions and field failures.",
      "Reliable with high variant diversity, because the variant is passed on automatically.",
      "Position, orientation and routing checked in one step.",
      "Prevents returns before the part leaves the plant.",
      "Individually trained AI models for your assemblies.",
    ],
    faq: [
      {
        question: "What is the difference to a presence check?",
        answer:
          "A presence check verifies whether a part is there. Assembly verification additionally checks whether it is seated, oriented and connected correctly.",
      },
      {
        question: "Can the system check cable and hose routing?",
        answer: "Yes, the routing of cables and hoses is one of the standard checks.",
      },
      {
        question: "Does this work with many variants?",
        answer:
          "Yes. The variant comes from the PLC or from a code that has been read, and the system selects the matching target state.",
      },
      {
        question: "How does a project work?",
        answer:
          "In four steps: use case assessment, hardware installation, training and configuration of the AI models, then autonomous inspection.",
      },
    ],
    ctaTitle: "Want to rule out assembly errors reliably?",
  },
}
