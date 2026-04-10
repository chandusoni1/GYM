const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const Exercise = require('../models/Exercise');
const connectDB = require('../config/db');

const exercises = [
  // ==================== CHEST ====================
  {
    name: 'Barbell Bench Press',
    category: 'Chest',
    difficulty: 'Intermediate',
    description: 'The barbell bench press is a classic upper-body exercise that targets the pectoralis major, anterior deltoids, and triceps. It is one of the most effective compound movements for building chest mass and upper body strength.',
    instructions: [
      'Lie flat on a bench with your feet firmly on the ground.',
      'Grip the barbell slightly wider than shoulder-width apart.',
      'Unrack the bar and lower it slowly to your mid-chest.',
      'Press the bar back up to full arm extension.',
      'Keep your shoulder blades pinched together throughout the movement.'
    ],
    tips: [
      'Keep your wrists straight and aligned with your forearms.',
      'Drive your feet into the ground for a stable base.',
      'Control the descent — don\'t bounce the bar off your chest.',
      'Breathe in as you lower, exhale as you press up.'
    ],
    musclesWorked: ['Pectoralis Major', 'Anterior Deltoids', 'Triceps'],
    image: 'https://images.unsplash.com/photo-1534368959876-26bf04f2c947?w=600&fit=crop',
    videoUrl: 'https://www.youtube.com/embed/rT7DgCr-3pg',
    sets: '4',
    reps: '8-12',
    restTime: '90 seconds'
  },
  {
    name: 'Push-Ups',
    category: 'Chest',
    difficulty: 'Beginner',
    description: 'Push-ups are a fundamental bodyweight exercise that builds chest, shoulder, and tricep strength. They require no equipment and can be performed anywhere, making them perfect for home workouts.',
    instructions: [
      'Start in a high plank position with hands slightly wider than shoulder-width.',
      'Keep your body in a straight line from head to heels.',
      'Lower your body until your chest nearly touches the floor.',
      'Push back up to the starting position.',
      'Maintain core engagement throughout the movement.'
    ],
    tips: [
      'Avoid letting your hips sag or pike up.',
      'Look slightly ahead of your hands, not straight down.',
      'Modify on your knees if full push-ups are too challenging.',
      'Try diamond push-ups to target triceps more.'
    ],
    musclesWorked: ['Pectoralis Major', 'Triceps', 'Anterior Deltoids', 'Core'],
    image: 'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=600&fit=crop',
    videoUrl: 'https://www.youtube.com/embed/IODxDxX7oi4',
    sets: '3-4',
    reps: '15-25',
    restTime: '60 seconds'
  },
  {
    name: 'Incline Dumbbell Press',
    category: 'Chest',
    difficulty: 'Intermediate',
    description: 'The incline dumbbell press targets the upper portion of the chest (clavicular head) and the front shoulders. Using dumbbells allows for a greater range of motion compared to the barbell variation.',
    instructions: [
      'Set an adjustable bench to a 30-45 degree incline.',
      'Sit back with a dumbbell in each hand resting on your thighs.',
      'Kick the dumbbells up to shoulder height as you lean back.',
      'Press the dumbbells upward until arms are extended.',
      'Lower the weights slowly to chest level and repeat.'
    ],
    tips: [
      'Don\'t set the incline too steep — 30-45 degrees is optimal.',
      'Keep your elbows at about a 45-degree angle from your torso.',
      'Squeeze the chest at the top of the movement.',
      'Use a spotter for heavier sets.'
    ],
    musclesWorked: ['Upper Pectoralis', 'Anterior Deltoids', 'Triceps'],
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&fit=crop',
    videoUrl: 'https://www.youtube.com/embed/8iPEnn-ltC8',
    sets: '3-4',
    reps: '10-12',
    restTime: '75 seconds'
  },
  {
    name: 'Cable Flyes',
    category: 'Chest',
    difficulty: 'Intermediate',
    description: 'Cable flyes provide constant tension on the chest muscles throughout the entire range of motion. This isolation exercise is excellent for developing chest definition and the inner chest.',
    instructions: [
      'Set the pulleys at the highest position on a cable machine.',
      'Grab a handle in each hand and step forward.',
      'With a slight bend in your elbows, bring your hands together in front.',
      'Squeeze the chest muscles at the bottom of the movement.',
      'Slowly return to the starting position with arms wide.'
    ],
    tips: [
      'Keep a slight bend in your elbows throughout the movement.',
      'Focus on squeezing the chest, not pushing with the arms.',
      'Control the weight on the way back — don\'t let it snap back.',
      'Try different pulley heights for varied chest activation.'
    ],
    musclesWorked: ['Pectoralis Major', 'Anterior Deltoids'],
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&fit=crop',
    videoUrl: 'https://www.youtube.com/embed/Iwe6AmxVf7o',
    sets: '3',
    reps: '12-15',
    restTime: '60 seconds'
  },
  {
    name: 'Chest Dips',
    category: 'Chest',
    difficulty: 'Advanced',
    description: 'Chest dips are a powerful compound bodyweight exercise that heavily targets the lower chest, triceps, and front deltoids. By leaning forward, you shift the focus from triceps to chest.',
    instructions: [
      'Grip the parallel dip bars and lift yourself to the starting position.',
      'Lean your torso forward about 30 degrees.',
      'Lower your body by bending your elbows until you feel a stretch in the chest.',
      'Push yourself back up to the starting position.',
      'Keep leaning forward throughout to target the chest.'
    ],
    tips: [
      'Lean forward to emphasize chest over triceps.',
      'Don\'t go too deep if you have shoulder issues.',
      'Add a weight belt for extra resistance when bodyweight becomes easy.',
      'Cross your ankles behind you for stability.'
    ],
    musclesWorked: ['Lower Pectoralis', 'Triceps', 'Anterior Deltoids'],
    image: 'https://images.unsplash.com/photo-1597347316205-36f6c451902a?w=600&fit=crop',
    videoUrl: 'https://www.youtube.com/embed/dX_nSOOJIsE',
    sets: '3-4',
    reps: '8-12',
    restTime: '90 seconds'
  },

  // ==================== BACK ====================
  {
    name: 'Pull-Ups',
    category: 'Back',
    difficulty: 'Intermediate',
    description: 'Pull-ups are one of the best bodyweight exercises for building a wide, strong back. They primarily target the latissimus dorsi and also engage the biceps, rhomboids, and rear deltoids.',
    instructions: [
      'Grab the pull-up bar with an overhand grip, slightly wider than shoulders.',
      'Hang with arms fully extended and feet off the ground.',
      'Pull yourself up until your chin is above the bar.',
      'Lower yourself slowly back to the starting position.',
      'Avoid swinging or using momentum.'
    ],
    tips: [
      'Engage your lats by thinking about pulling your elbows down.',
      'Use resistance bands for assistance if you can\'t do full pull-ups.',
      'Avoid kipping or swinging for strict form.',
      'Try different grip widths for varied back stimulation.'
    ],
    musclesWorked: ['Latissimus Dorsi', 'Biceps', 'Rhomboids', 'Rear Deltoids'],
    image: 'https://images.unsplash.com/photo-1598266663439-2056e6900339?w=600&fit=crop',
    videoUrl: 'https://www.youtube.com/embed/eGo4IYlbE5g',
    sets: '4',
    reps: '6-12',
    restTime: '90 seconds'
  },
  {
    name: 'Barbell Bent-Over Row',
    category: 'Back',
    difficulty: 'Intermediate',
    description: 'The barbell bent-over row is a staple compound movement for building back thickness. It targets the mid-back, lats, and rhomboids while also strengthening the lower back and core.',
    instructions: [
      'Stand with feet hip-width apart, holding a barbell with overhand grip.',
      'Hinge at the hips until your torso is roughly 45 degrees.',
      'Pull the barbell toward your lower chest/upper abdomen.',
      'Squeeze your shoulder blades together at the top.',
      'Lower the bar slowly and repeat.'
    ],
    tips: [
      'Keep your back flat — avoid rounding the spine.',
      'Pull with your elbows, not your hands.',
      'Use wrist straps for heavy sets if grip is a limiting factor.',
      'Control the eccentric (lowering) portion for more muscle activation.'
    ],
    musclesWorked: ['Latissimus Dorsi', 'Rhomboids', 'Trapezius', 'Biceps', 'Erector Spinae'],
    image: 'https://images.unsplash.com/photo-1603287681836-b174ce5074c2?w=600&fit=crop',
    videoUrl: 'https://www.youtube.com/embed/FWJR5Ve8bnQ',
    sets: '4',
    reps: '8-12',
    restTime: '90 seconds'
  },
  {
    name: 'Lat Pulldown',
    category: 'Back',
    difficulty: 'Beginner',
    description: 'The lat pulldown is a machine-based exercise that mimics the pull-up movement. It\'s excellent for beginners who can\'t yet do pull-ups and for advanced lifters looking to isolate the lats.',
    instructions: [
      'Sit at a lat pulldown machine and adjust the knee pad.',
      'Grab the bar with a wide overhand grip.',
      'Pull the bar down to your upper chest.',
      'Squeeze your lats at the bottom of the movement.',
      'Slowly let the bar return to the starting position.'
    ],
    tips: [
      'Lean back slightly — about 15-20 degrees.',
      'Pull the bar to your chest, not behind your neck.',
      'Focus on pulling with your back, not your arms.',
      'Try different grip attachments for variety.'
    ],
    musclesWorked: ['Latissimus Dorsi', 'Biceps', 'Rear Deltoids'],
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&fit=crop',
    videoUrl: 'https://www.youtube.com/embed/CAwf7n6Luuc',
    sets: '3-4',
    reps: '10-12',
    restTime: '75 seconds'
  },
  {
    name: 'Seated Cable Row',
    category: 'Back',
    difficulty: 'Beginner',
    description: 'The seated cable row is a compound exercise that targets the middle back. The constant tension from the cable ensures continuous muscle engagement throughout the range of motion.',
    instructions: [
      'Sit at a cable row station with feet on the footrests.',
      'Grab the V-bar handle with both hands.',
      'Pull the handle toward your lower chest/upper abdomen.',
      'Squeeze your shoulder blades together at full contraction.',
      'Extend arms slowly to return to start.'
    ],
    tips: [
      'Keep your torso stationary — don\'t rock back and forth.',
      'Focus on squeezing the back at peak contraction.',
      'Use a moderate weight that allows full range of motion.',
      'Try single-arm rows for addressing imbalances.'
    ],
    musclesWorked: ['Rhomboids', 'Latissimus Dorsi', 'Trapezius', 'Biceps'],
    image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=600&fit=crop',
    videoUrl: 'https://www.youtube.com/embed/GZbfZ033f74',
    sets: '3',
    reps: '10-12',
    restTime: '60 seconds'
  },
  {
    name: 'Deadlift',
    category: 'Back',
    difficulty: 'Advanced',
    description: 'The conventional deadlift is the king of all exercises. It works virtually every muscle in the body, with primary emphasis on the posterior chain — erector spinae, glutes, and hamstrings.',
    instructions: [
      'Stand with feet hip-width apart, barbell over mid-foot.',
      'Bend at the hips and knees to grip the bar just outside your knees.',
      'Keep your chest up and back flat.',
      'Drive through your heels to stand up with the bar.',
      'Lock out at the top by squeezing glutes, then lower the bar.'
    ],
    tips: [
      'Never round your lower back — maintain a neutral spine.',
      'The bar should stay close to your body throughout the lift.',
      'Use mixed grip or straps for heavy sets.',
      'Start with lighter weight to master form before going heavy.'
    ],
    musclesWorked: ['Erector Spinae', 'Glutes', 'Hamstrings', 'Trapezius', 'Forearms'],
    image: 'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=600&fit=crop',
    videoUrl: 'https://www.youtube.com/embed/op9kVnSso6Q',
    sets: '4-5',
    reps: '5-8',
    restTime: '120 seconds'
  },

  // ==================== LEGS ====================
  {
    name: 'Barbell Squat',
    category: 'Legs',
    difficulty: 'Intermediate',
    description: 'The barbell back squat is the cornerstone of any leg workout. This compound movement builds overall leg mass and strength while engaging the core and spinal erectors for stability.',
    instructions: [
      'Position the barbell on your upper traps/rear deltoids.',
      'Stand with feet shoulder-width apart, toes slightly turned out.',
      'Brace your core and descend by bending hips and knees simultaneously.',
      'Lower until thighs are at least parallel to the ground.',
      'Drive through your heels to stand back up.'
    ],
    tips: [
      'Keep your knees tracking over your toes.',
      'Don\'t let your knees cave inward.',
      'Maintain an upright torso — avoid excessive forward lean.',
      'Use squat shoes or elevate heels if you lack ankle mobility.'
    ],
    musclesWorked: ['Quadriceps', 'Glutes', 'Hamstrings', 'Core', 'Erector Spinae'],
    image: 'https://images.unsplash.com/photo-1566241142559-40e1dab266c6?w=600&fit=crop',
    videoUrl: 'https://www.youtube.com/embed/bEv6CCg2BC8',
    sets: '4',
    reps: '8-12',
    restTime: '120 seconds'
  },
  {
    name: 'Walking Lunges',
    category: 'Legs',
    difficulty: 'Beginner',
    description: 'Walking lunges are a dynamic unilateral exercise that builds leg strength, balance, and coordination. They target the quads, glutes, and hamstrings while challenging stability.',
    instructions: [
      'Stand upright holding dumbbells at your sides (optional).',
      'Step forward with one leg into a lunge position.',
      'Lower your back knee until it nearly touches the ground.',
      'Push off the front foot and step forward with the other leg.',
      'Continue alternating legs as you walk forward.'
    ],
    tips: [
      'Take longer steps to emphasize glutes, shorter for quads.',
      'Keep your torso upright and core engaged.',
      'Start with bodyweight before adding dumbbells.',
      'If space is limited, do reverse lunges in place.'
    ],
    musclesWorked: ['Quadriceps', 'Glutes', 'Hamstrings', 'Calves'],
    image: 'https://images.unsplash.com/photo-1434608519344-49d77a699e1d?w=600&fit=crop',
    videoUrl: 'https://www.youtube.com/embed/L8fvypPrzzs',
    sets: '3',
    reps: '12-16 steps',
    restTime: '60 seconds'
  },
  {
    name: 'Leg Press',
    category: 'Legs',
    difficulty: 'Beginner',
    description: 'The leg press is a machine-based exercise that allows you to move heavy loads safely. It\'s great for building quad and glute strength without the spinal loading of a squat.',
    instructions: [
      'Sit on the leg press machine with your back against the pad.',
      'Place feet shoulder-width apart on the platform.',
      'Release the safety handles and lower the weight.',
      'Bend your knees to about 90 degrees.',
      'Press the platform away by extending your legs.'
    ],
    tips: [
      'Don\'t lock out your knees completely at the top.',
      'Place feet higher on the platform for more glute emphasis.',
      'Keep your lower back pressed firmly against the pad.',
      'Use a moderate rep range — this exercise handles heavy volume well.'
    ],
    musclesWorked: ['Quadriceps', 'Glutes', 'Hamstrings'],
    image: 'https://images.unsplash.com/photo-1621645582930-a0e94e950563?w=600&fit=crop',
    videoUrl: 'https://www.youtube.com/embed/IZxyjW7MPJQ',
    sets: '4',
    reps: '10-15',
    restTime: '90 seconds'
  },
  {
    name: 'Romanian Deadlift',
    category: 'Legs',
    difficulty: 'Intermediate',
    description: 'The Romanian deadlift (RDL) is the best exercise for targeting the hamstrings and glutes. Unlike conventional deadlifts, the RDL emphasizes the eccentric stretch of the posterior chain.',
    instructions: [
      'Stand holding a barbell or dumbbells with a hip-width stance.',
      'Keep knees slightly bent throughout the movement.',
      'Hinge at the hips, pushing them back as you lower the weight.',
      'Lower until you feel a deep stretch in your hamstrings.',
      'Drive your hips forward to return to standing.'
    ],
    tips: [
      'Keep the weight close to your legs throughout.',
      'The movement comes from the hips, not the lower back.',
      'Stop the descent when you feel max hamstring stretch.',
      'Squeeze your glutes hard at the top of each rep.'
    ],
    musclesWorked: ['Hamstrings', 'Glutes', 'Erector Spinae'],
    image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=600&fit=crop',
    videoUrl: 'https://www.youtube.com/embed/7j-2w4-P14I',
    sets: '3-4',
    reps: '10-12',
    restTime: '75 seconds'
  },
  {
    name: 'Calf Raises',
    category: 'Legs',
    difficulty: 'Beginner',
    description: 'Standing calf raises isolate the gastrocnemius and soleus muscles. Strong calves improve athletic performance, ankle stability, and complete the lower body aesthetically.',
    instructions: [
      'Stand on a raised surface with the balls of your feet on the edge.',
      'Let your heels hang below the platform for a full stretch.',
      'Rise up onto your toes as high as possible.',
      'Hold the peak contraction for 1-2 seconds.',
      'Lower slowly back to the stretched position.'
    ],
    tips: [
      'Use a slow tempo — calves respond well to time under tension.',
      'Try both straight-leg (gastrocnemius) and bent-knee (soleus) variations.',
      'Use the full range of motion for best results.',
      'Do at least 15+ reps — calves need higher volume.'
    ],
    musclesWorked: ['Gastrocnemius', 'Soleus'],
    image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=600&fit=crop',
    videoUrl: 'https://www.youtube.com/embed/-M4-G8p8fmc',
    sets: '4',
    reps: '15-20',
    restTime: '45 seconds'
  },

  // ==================== ARMS ====================
  {
    name: 'Barbell Bicep Curl',
    category: 'Arms',
    difficulty: 'Beginner',
    description: 'The barbell bicep curl is the most straightforward and effective exercise for building bicep mass. It allows you to use heavier loads than dumbbell variations.',
    instructions: [
      'Stand upright holding a barbell with an underhand (supinated) grip.',
      'Keep your elbows tucked close to your sides.',
      'Curl the bar up toward your shoulders by flexing your biceps.',
      'Squeeze at the top of the movement.',
      'Lower the bar slowly back to the starting position.'
    ],
    tips: [
      'Avoid swinging or using your back to lift the weight.',
      'Keep elbows stationary — only your forearms should move.',
      'Use an EZ-bar if straight bar causes wrist discomfort.',
      'Try 21s (7 bottom half, 7 top half, 7 full reps) for intensity.'
    ],
    musclesWorked: ['Biceps Brachii', 'Brachialis', 'Forearms'],
    image: 'https://images.unsplash.com/photo-1581009137042-c552e485697a?w=600&fit=crop',
    videoUrl: 'https://www.youtube.com/embed/kwG2ipFRgFo',
    sets: '3-4',
    reps: '10-12',
    restTime: '60 seconds'
  },
  {
    name: 'Tricep Pushdown',
    category: 'Arms',
    difficulty: 'Beginner',
    description: 'The cable tricep pushdown is an isolation exercise that effectively targets all three heads of the triceps. It\'s a staple in any arm training program.',
    instructions: [
      'Stand in front of a cable machine with a straight or V-bar attachment.',
      'Grip the bar with an overhand grip, elbows at your sides.',
      'Push the bar down by extending your elbows.',
      'Squeeze the triceps at full extension.',
      'Slowly return to the starting position without letting elbows flare.'
    ],
    tips: [
      'Keep your upper arms stationary throughout the movement.',
      'Lean slightly forward for better tricep activation.',
      'Try rope attachments for peak contraction at the bottom.',
      'Don\'t use too much weight — this is about isolation and squeeze.'
    ],
    musclesWorked: ['Triceps (all three heads)'],
    image: 'https://images.unsplash.com/photo-1530822847156-5df684ec5ee1?w=600&fit=crop',
    videoUrl: 'https://www.youtube.com/embed/2-LAMcpzODU',
    sets: '3',
    reps: '12-15',
    restTime: '60 seconds'
  },
  {
    name: 'Hammer Curls',
    category: 'Arms',
    difficulty: 'Beginner',
    description: 'Hammer curls target the brachialis and brachioradialis muscles in addition to the biceps. The neutral grip builds arm thickness and forearm strength.',
    instructions: [
      'Stand holding dumbbells at your sides with palms facing each other.',
      'Keep your elbows close to your body.',
      'Curl the dumbbells up while maintaining the neutral grip.',
      'Squeeze at the top of the movement.',
      'Lower slowly to the starting position.'
    ],
    tips: [
      'Alternate arms or curl both simultaneously.',
      'Keep the neutral grip throughout — don\'t rotate your wrists.',
      'Use a controlled tempo for maximum time under tension.',
      'These build the "peak" look of the biceps from the front.'
    ],
    musclesWorked: ['Brachialis', 'Biceps Brachii', 'Brachioradialis'],
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&fit=crop',
    videoUrl: 'https://www.youtube.com/embed/zC3nLlEvin4',
    sets: '3',
    reps: '10-12',
    restTime: '60 seconds'
  },
  {
    name: 'Skull Crushers',
    category: 'Arms',
    difficulty: 'Intermediate',
    description: 'Skull crushers (lying tricep extensions) are one of the best exercises for building tricep mass, especially the long head. They provide an excellent stretch and contraction of the triceps.',
    instructions: [
      'Lie flat on a bench holding an EZ-bar or dumbbells above your chest.',
      'Keep upper arms perpendicular to the floor.',
      'Bend your elbows to lower the weight toward your forehead.',
      'Stop just above your forehead (hence the name).',
      'Extend your elbows to press the weight back up.'
    ],
    tips: [
      'Keep your elbows pointing up — don\'t let them flare out.',
      'Lower the weight behind your head slightly for more long-head stretch.',
      'Use a moderate weight to protect your elbows.',
      'Superset with close-grip bench press for maximum tricep pump.'
    ],
    musclesWorked: ['Triceps (long head emphasis)', 'Anconeus'],
    image: 'https://images.unsplash.com/photo-1532029837206-abbe2b7620e3?w=600&fit=crop',
    videoUrl: 'https://www.youtube.com/embed/d_KZxkY_0cM',
    sets: '3',
    reps: '10-12',
    restTime: '75 seconds'
  },
  {
    name: 'Preacher Curl',
    category: 'Arms',
    difficulty: 'Intermediate',
    description: 'The preacher curl eliminates momentum and cheating by bracing the upper arms against a pad. This strict isolation makes it one of the best exercises for bicep peak development.',
    instructions: [
      'Sit at a preacher curl bench with your armpits resting on the top edge.',
      'Grab the barbell or dumbbell with an underhand grip.',
      'Curl the weight upward by contracting your biceps.',
      'Squeeze hard at the top of the movement.',
      'Lower the weight slowly back to full arm extension.'
    ],
    tips: [
      'Don\'t fully lock out at the bottom to keep tension on the biceps.',
      'Use a controlled negative — 3-4 seconds on the way down.',
      'Try single-arm dumbbell preacher curls for focused work.',
      'This is a strict exercise — use lighter weight than standing curls.'
    ],
    musclesWorked: ['Biceps Brachii (short head emphasis)', 'Brachialis'],
    image: 'https://images.unsplash.com/photo-1584466977773-e625c37cdd50?w=600&fit=crop',
    videoUrl: 'https://www.youtube.com/embed/fIWP-FRFNU0',
    sets: '3',
    reps: '10-12',
    restTime: '60 seconds'
  },

  // ==================== ABS ====================
  {
    name: 'Crunches',
    category: 'Abs',
    difficulty: 'Beginner',
    description: 'Crunches are a classic abdominal exercise that targets the rectus abdominis. They\'re simple, effective, and a great starting point for building core strength.',
    instructions: [
      'Lie flat on your back with knees bent and feet flat on the floor.',
      'Place your hands behind your head or crossed on your chest.',
      'Curl your upper body forward, lifting your shoulders off the ground.',
      'Squeeze your abs at the top of the movement.',
      'Lower back down slowly with control.'
    ],
    tips: [
      'Don\'t pull on your neck — use your abs to lift.',
      'Exhale as you crunch up, inhale as you lower.',
      'Focus on the contraction, not the range of motion.',
      'Add a twist at the top to target obliques.'
    ],
    musclesWorked: ['Rectus Abdominis', 'Obliques'],
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&fit=crop',
    videoUrl: 'https://www.youtube.com/embed/Xyd_fa5zoEU',
    sets: '3',
    reps: '20-25',
    restTime: '45 seconds'
  },
  {
    name: 'Plank',
    category: 'Abs',
    difficulty: 'Beginner',
    description: 'The plank is an isometric core exercise that builds endurance in the abs, obliques, and lower back. It\'s one of the best exercises for overall core stability.',
    instructions: [
      'Start in a forearm plank position with elbows under shoulders.',
      'Keep your body in a straight line from head to heels.',
      'Engage your abs by pulling your belly button toward your spine.',
      'Hold the position for the prescribed time.',
      'Breathe steadily throughout the hold.'
    ],
    tips: [
      'Don\'t let your hips sag or pike up.',
      'Squeeze your glutes and quads for total body tension.',
      'Start with 30 seconds and build up to 60-90 seconds.',
      'Try side planks and plank variations for progressive difficulty.'
    ],
    musclesWorked: ['Rectus Abdominis', 'Transverse Abdominis', 'Obliques', 'Erector Spinae'],
    image: 'https://images.unsplash.com/photo-1566241142559-40e1dab266c6?w=600&fit=crop',
    videoUrl: 'https://www.youtube.com/embed/ASdvN_XEl_c',
    sets: '3',
    reps: '30-60 seconds',
    restTime: '45 seconds'
  },
  {
    name: 'Hanging Leg Raise',
    category: 'Abs',
    difficulty: 'Advanced',
    description: 'Hanging leg raises are one of the most challenging and effective ab exercises. They target the lower abs intensely while also engaging the hip flexors and grip strength.',
    instructions: [
      'Hang from a pull-up bar with arms fully extended.',
      'Keep your legs straight or slightly bent.',
      'Raise your legs by flexing your hips and abs until parallel to the floor.',
      'Hold briefly at the top.',
      'Lower slowly back to the starting position.'
    ],
    tips: [
      'Avoid swinging — use strict form.',
      'Bend your knees if straight-leg raises are too hard.',
      'Curl your pelvis up at the top for maximum ab contraction.',
      'Use ab straps if your grip gives out before your abs.'
    ],
    musclesWorked: ['Lower Rectus Abdominis', 'Hip Flexors', 'Obliques'],
    image: 'https://images.unsplash.com/photo-1597452485669-2c7bb5fef90d?w=600&fit=crop',
    videoUrl: 'https://www.youtube.com/embed/hdng3Nm1x_E',
    sets: '3-4',
    reps: '10-15',
    restTime: '60 seconds'
  },
  {
    name: 'Russian Twist',
    category: 'Abs',
    difficulty: 'Intermediate',
    description: 'Russian twists are a rotational core exercise that targets the obliques and the entire midsection. Adding a weight plate or medicine ball increases the challenge.',
    instructions: [
      'Sit on the floor with knees bent and feet slightly off the ground.',
      'Lean back slightly to create a V-shape with your torso and thighs.',
      'Hold a weight plate or medicine ball at chest height.',
      'Rotate your torso to the left, touching the weight to the ground.',
      'Rotate to the right and repeat in a controlled motion.'
    ],
    tips: [
      'Keep your feet off the ground for extra core engagement.',
      'Rotate from the core, not just the arms.',
      'Start without weight to master the movement pattern.',
      'Go slowly — this isn\'t about speed, it\'s about control.'
    ],
    musclesWorked: ['Obliques', 'Rectus Abdominis', 'Hip Flexors'],
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&fit=crop',
    videoUrl: 'https://www.youtube.com/embed/wkD8rjkodUI',
    sets: '3',
    reps: '20 (10 each side)',
    restTime: '45 seconds'
  },
  {
    name: 'Ab Wheel Rollout',
    category: 'Abs',
    difficulty: 'Advanced',
    description: 'The ab wheel rollout is an advanced core exercise that provides an intense eccentric stretch and contraction of the entire abdominal wall. It builds serious core strength and stability.',
    instructions: [
      'Kneel on the floor holding an ab wheel with both hands.',
      'Position the wheel directly under your shoulders.',
      'Slowly roll the wheel forward, extending your body.',
      'Go as far as you can while maintaining a flat back.',
      'Contract your abs to pull the wheel back to the starting position.'
    ],
    tips: [
      'Start with partial range of motion and increase over time.',
      'Don\'t let your lower back arch — this means you\'ve gone too far.',
      'Squeeze your glutes to protect the lower back.',
      'Progress to standing rollouts once you master the kneeling version.'
    ],
    musclesWorked: ['Rectus Abdominis', 'Transverse Abdominis', 'Obliques', 'Lats', 'Shoulders'],
    image: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=600&fit=crop',
    videoUrl: 'https://www.youtube.com/embed/rqiTPa4MC9o',
    sets: '3',
    reps: '8-12',
    restTime: '75 seconds'
  }
];

const seedDatabase = async () => {
  try {
    await connectDB();
    
    // Clear existing exercises
    await Exercise.deleteMany({});
    console.log('Cleared existing exercises');

    // Insert new exercises
    const created = await Exercise.insertMany(exercises);
    console.log(`Successfully seeded ${created.length} exercises`);

    console.log('\nExercises by category:');
    const categories = ['Chest', 'Back', 'Legs', 'Arms', 'Abs'];
    for (const cat of categories) {
      const count = created.filter(e => e.category === cat).length;
      console.log(`  ${cat}: ${count} exercises`);
    }

    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedDatabase();
