const learningGlossary = (() => {
  const learningTerms = [
    ['Operant conditioning', 'Learning through the consequences of a behaviour. Reinforcement makes the behaviour more likely to happen again, and punishment makes it less likely.'],
    ['Reinforcement', 'When a consequence makes the behaviour that led to it more likely to happen again.'],
    ['Reinforcer', 'Something that increases the chance of a behaviour happening again when it follows that behaviour.', 'reinforcers'],
    ['Positive reinforcement', 'Adding a rewarding consequence after a behaviour so the behaviour becomes more likely to happen again.'],
    ['Negative reinforcement', 'A behaviour becomes more likely when it removes or prevents something unpleasant.'],
    ['Punishment', 'A consequence that makes a behaviour happen less often.'],
    ['Stimulus', 'An object or event that can prompt a reaction, such as a sound or a touch.', 'stimuli'],
    ['Response', 'A reaction to a stimulus, such as an action, a feeling or a physical change.', 'responses'],
  ];
  const shared = [
    ['Nature versus nurture', 'The question of how much behaviour is shaped by biology and how much by experience.', 'nature vs nurture'],
    ['Individual explanation', 'Explaining behaviour through characteristics of the person or animal, such as age or previous experience.'],
    ['Individual factor', 'A characteristic of the person or animal that may affect their behaviour, such as age or previous experience.'],
    ['Situational explanation', 'Explaining behaviour through what is happening around the person or animal.'],
    ['Situational factor', 'Something in the surroundings or circumstances that may affect behaviour, such as the presence of an aggressive adult.', 'situational influence'],
  ];

  const byStudy = {
    milgram: [
      ["Obedience", "Doing what someone in authority directly tells you to do."],
      ["Authority figure", "Someone recognised as having the right to give instructions, such as the scientist running an experiment."],
      ["Social pressure", "The influence others exert on how a person feels they should behave."],
      ["Personal conscience", "A person’s own sense of whether an action is right or wrong."],
      ["Dispositional hypothesis", "The prediction that a person’s own characteristics, such as a tendency to be cruel, explain how far they obey."],
      ["Situational hypothesis", "The prediction that circumstances, such as pressure from someone in charge, explain how far a person obeys."],
      ["Teacher", "The participant who read the word pairs and believed he was giving electric shocks."],
      ["Learner", "The person acting the part of the man answering questions and apparently receiving shocks."],
      ["Verbal prod", "A spoken prompt used to urge someone to continue an action.", "verbal prods"],
      ["Nervous laughter", "Laughing in response to tension or discomfort, even when nothing seems funny."],
      ["Convulsions", "Sudden, uncontrollable movements of the body caused by muscles tightening and relaxing."],
    ],
    perry: [
      ["Personal space", "The area around your body that you prefer others to keep out of unless you welcome them closer."],
      ["Interpersonal distance", "The physical gap between two people."],
      ["Empathy", "The ability to understand another person’s perspective or share what they are feeling."],
      ["Oxytocin", "A hormone made in the brain that can affect how people respond to others.", "OT"],
      ["Social hormone", "A chemical messenger in the body that can influence social behaviour."],
      ["Amygdala", "A small area deep in the brain involved in processing emotional information, such as possible threats."],
      ["Social salience hypothesis", "The idea that oxytocin makes social information more noticeable. The response depends on the person and the situation."],
      ["Social cue", "A signal that helps you interpret a social situation, such as someone moving closer.", "social cues"],
      ["Interpersonal Reactivity Index", "A questionnaire that measures different aspects of empathy.", "IRI"],
      ["Perspective taking", "Trying to see a situation from someone else’s point of view."],
      ["Fantasy", "In this questionnaire, the tendency to imagine yourself experiencing a fictional character’s feelings and actions."],
      ["Empathic concern", "Feeling sympathy and concern for another person who is having difficulty."],
      ["Personal distress", "Your own feelings of anxiety or discomfort when you see someone else suffering."],
      ["Comfortable Interpersonal Distance", "The gap you would like someone else to keep so that you feel at ease.", "CID"],
      ["Authority figure", "A person in a position of authority, such as a teacher or employer."],
    ],
    piliavin: [
      ["Bystander", "A person who is present and sees an event happen.", "bystanders"],
      ["Bystander apathy", "When someone witnessing an emergency does not step in to help while other people are present."],
      ["Diffusion of responsibility", "Feeling less personally responsible for acting because other people are also there and could act."],
      ["Victim", "The person who appeared to need help after collapsing on the train.", "victims"],
      ["Model", "A person who demonstrates a behaviour that someone else may follow. Here he showed passengers how to help."],
      ["Critical area", "The section at the end of the carriage where the victim stood and fell."],
      ["Adjacent area", "The part of the carriage immediately next to the section where the victim fell."],
      ["Spontaneous help", "Assistance offered by a passenger before the model stepped in."],
      ["Arousal", "A state of physical and emotional alertness. Seeing an emergency can make this feel uncomfortable."],
      ["Arousal–cost–reward model", "An explanation of helping in which witnesses try to reduce their tension by weighing the costs and rewards of their possible responses."],
      ["Costs of helping", "Possible disadvantages of intervening, such as getting hurt or feeling embarrassed."],
      ["Rewards of helping", "Possible benefits of intervening, such as relief or approval from others."],
      ["Costs of not helping", "Possible consequences of staying back, such as guilt or continued distress."],
    ],
    andrade: [
      ["Doodling", "Making simple marks, shapes or drawings while occupied with another task. Here, participants shaded printed shapes."],
      ["Focused attention", "Directing mental effort to one source of information and ignoring distractions."],
      ["Divided attention", "Sharing mental effort between two or more tasks at the same time."],
      ["Concurrent task", "An activity carried out at the same time as the main task."],
      ["Encoding", "Turning incoming information into a form that can be stored in memory.", "encoded"],
      ["Retrieving", "Bringing stored information back to mind."],
      ["Working memory", "A system that temporarily holds and uses information while you are doing a task."],
      ["Central executive", "The part of the working memory model that directs attention and coordinates mental tasks."],
      ["Visuo-spatial processing", "Working with what things look like and where they are in space."],
      ["Auditory processing", "Interpreting sounds, including spoken words."],
      ["Daydreaming", "Letting your thoughts drift away from what is happening around you."],
      ["Arousal", "Your level of physical and mental alertness."],
      ["Monitored information", "Details that the listener was specifically asked to notice, here the names of people coming to the party."],
      ["Incidental information", "Details that were present but that the listener was not asked to look out for, such as place names."],
      ["False alarm", "An answer incorrectly given as a target, such as the name of a person who could not attend.", "false alarms"],
      ["Rehearsal", "Repeating information to yourself to help you remember it."],
      ["Memory", "The ability to take in, store and retrieve information."],
      ["Attention", "Directing mental effort towards particular information or activities."],
      ["Recall", "Retrieving information from memory, such as naming the places heard in a message."],
    ],
    baron: [
      ["Theory of mind", "Understanding that other people have their own beliefs, intentions and feelings, which can differ from yours."],
      ["Social sensitivity", "The ability to notice and interpret social cues, such as someone’s expression or tone of voice."],
      ["Mental state", "What a person is thinking, feeling or intending at a particular moment.", "mental states"],
      ["Complex mental states", "States that involve inferring someone’s thoughts, beliefs or intentions from the available clues."],
      ["Basic emotions", "Emotions such as happiness, sadness and anger that can often be recognised from an expression alone."],
      ["Autism spectrum", "A range of developmental differences affecting social communication, interaction, interests and patterns of behaviour. Experiences vary between individuals."],
      ["Asperger syndrome", "A historical diagnostic term for a form of autism, generally without significant early language delay. The researchers used this term for some participants.", "Asperger syndrome (AS)"],
      ["High-functioning autism", "A historical term used here for autistic participants whose IQ was in the typical range or above. It says little about their individual support needs.", "high-functioning autism (HFA)"],
      ["AS/HFA", "The study’s combined group of adults diagnosed at the time with Asperger syndrome or high-functioning autism."],
      ["Target word", "The word the judges agreed best described the mental state shown in the photograph.", "target words"],
      ["Foil", "A plausible alternative word offered alongside the agreed answer.", "foils"],
      ["Autism Spectrum Quotient", "A self-report measure of autistic traits. A higher score indicates more traits reported by that person.", "AQ"],
      ["Gaze direction", "The direction in which someone is looking."],
    ],
    pozzulo: [
      ["Eyewitness testimony", "Information someone gives from memory about an event they witnessed."],
      ["Recall", "Bringing information back to mind, for example describing someone without looking at their picture."],
      ["Recognition", "Deciding whether something in front of you matches something you have seen before."],
      ["Post-event information", "Information received after seeing an event that may influence how it is remembered."],
      ["Line-up", "A set of people or photographs shown to a witness to see whether they recognise the person they saw.", "line-ups"],
      ["Target", "The person or character the participant saw in the video.", "targets"],
      ["Foil", "A similar-looking face in the line-up that is not the person or character from the video.", "foils"],
      ["Target-present line-up", "A line-up that contains the person or character seen earlier.", "target-present line-ups", "target present", "target-present"],
      ["Target-absent line-up", "A line-up that does not contain the person or character seen earlier.", "target-absent line-ups", "target absent", "target-absent"],
      ["False positive response", "Identifying an incorrect face as the one seen earlier.", "false positive responses", "false positive", "false positives"],
      ["Correct rejection", "Accurately indicating that the face seen earlier is missing from the line-up.", "correct rejections"],
      ["False rejection", "Saying that none of the faces matches when the face seen earlier is actually present."],
      ["Cognitive demands", "The mental work a task requires, such as remembering a face and comparing it with several alternatives."],
      ["Social demands", "Expectations a person feels in a social situation, such as thinking an adult expects them to choose a face."],
      ["Silhouette", "An outline representing the option that none of the faces is the one seen earlier."],
    ],
    dement: [
      ["Ultradian rhythm", "A biological cycle that repeats more than once in 24 hours. The repeated stages of sleep are one example.", "ultradian rhythms"],
      ["Dreaming", "Experiencing images, sounds, thoughts or emotions during sleep."],
      ["Dream recall", "Being able to remember and describe a dream after waking."],
      ["REM sleep", "A stage of sleep with bursts of rapid eye movements and relatively fast, low-voltage brain waves.", "REM", "rapid eye movement (REM) sleep"],
      ["NREM sleep", "Sleep without the bursts of rapid eye movement typical of REM. It includes both lighter and deeper stages.", "NREM", "non-REM sleep", "non-REM (NREM) sleep"],
      ["Sleep spindles", "Brief bursts of faster brain-wave activity during non-REM sleep."],
      ["Electroencephalograph", "A machine that records electrical activity in the brain through electrodes on the scalp.", "EEG", "electroencephalograph (EEG)"],
      ["Electrooculography", "Recording eye movements by measuring changes in electrical potential with electrodes placed near the eyes.", "EOG", "electrooculography (EOG)"],
      ["Electrodes", "Small sensors attached to the skin to detect electrical signals.", "electrode"],
    ],
    hassett: [
      ["Play", "Activity often seen in young animals that can help them practise skills used later in life."],
      ["Sex differences", "Differences observed when males and females are compared as groups. Individuals in each group can vary."],
      ["Socialisation", "Learning how to behave through contact with other people or members of the same group."],
      ["Hormones", "Chemical messengers carried in the blood that influence how parts of the body develop and work.", "hormone"],
      ["Androgens", "A group of hormones, including testosterone, involved in sexual development. Both males and females produce them."],
      ["Prenatal", "Occurring before birth."],
      ["Congenital adrenal hyperplasia", "An inherited condition affecting hormone production in the adrenal glands. Some forms cause higher androgen levels before birth.", "CAH", "congenital adrenal hyperplasia (CAH)"],
      ["Rough-and-tumble play", "Physical play such as chasing or play fighting."],
      ["Plush toys", "Soft, stuffed toys, such as a teddy bear.", "plush toy"],
      ["Troop", "A social group of monkeys living together."],
      ["Dominance rank", "An animal’s position in its social group, which can affect its access to objects and other resources."],
    ],
    holzel: [
      ["Mindfulness", "Paying attention to what is happening now, on purpose and without judging it."],
      ["Mindfulness-Based Stress Reduction", "An eight-week programme that uses practices such as meditation, body scans and mindful yoga to help people manage stress.", "MBSR", "Mindfulness-Based Stress Reduction (MBSR)"],
      ["Localisation of function", "The idea that particular areas of the brain are especially involved in particular tasks."],
      ["Neuroplasticity", "The brain’s ability to change its structure or how it works in response to experience."],
      ["Grey matter", "Brain tissue containing many nerve cell bodies and their connections."],
      ["Grey matter concentration", "An estimate of the proportion of grey matter in a small part of a brain image. It does not measure how active that area is."],
      ["Hippocampus", "A brain structure important for learning and forming memories. There is one on each side of the brain."],
      ["Insula", "An area of the brain involved in sensing what is happening inside the body, such as noticing a heartbeat."],
      ["Body scan", "A mindfulness exercise that moves attention through different parts of the body, noticing sensations in each one."],
      ["Mindful yoga", "Gentle movement and stretching while paying attention to breathing and bodily sensations."],
      ["Sitting meditation", "A seated practice in which attention can start on breathing and gradually include other sensations, thoughts and feelings."],
      ["Posterior cingulate cortex", "A brain region involved in processes such as thinking about yourself and your experiences.", "PCC", "posterior cingulate cortex (PCC)"],
      ["Temporo-parietal junction", "An area where the temporal and parietal lobes meet. It is involved in taking another person’s perspective.", "TPJ", "temporo-parietal junction (TPJ)"],
      ["Cerebellum", "A structure at the back of the brain involved in coordinating movement and in some mental and emotional processes."],
      ["Vermis", "The central part of the cerebellum between its two sides."],
      ["Brainstem", "The part of the brain connecting it to the spinal cord. It helps regulate automatic functions such as breathing."],
    ],
    bandura: [
      ...learningTerms,
      ['Social learning theory', 'The idea that people can learn new behaviours by observing others and may copy what they saw later.'],
      ['Social learning', 'Learning a new behaviour by observing someone else.', 'observational learning'],
      ['Model', 'A person whose behaviour someone else watches and may copy. In this study, the model was an adult.', 'adult model', 'role model'],
      ['Modelling', 'Demonstrating behaviour that another person can observe and may copy.'],
      ['Imitation', 'Copying an action or words you observed another person use.'],
      ['Imitate', 'To copy an action or words you observed another person use.'],
      ['Imitative', 'Copied from a model’s behaviour.'],
      ['Aggression', 'Behaviour aimed at harming someone physically or psychologically. In this study, aggressive actions and words were recorded during play.'],
      ['Aggressive', 'Involving behaviour intended to cause physical or psychological harm.'],
      ['Attention', 'Focusing on what the model does so the behaviour can be learned.'],
      ['Retention', 'Storing what the model did in long-term memory so you can recall it later.'],
      ['Reproduction', 'Being able to copy the behaviour you watched and remembered.'],
      ['Motivation', 'Having a reason to copy the behaviour, such as expecting a reward.'],
      ['Vicarious reinforcement', 'Seeing someone else get rewarded for a behaviour can make you more likely to copy it.'],
      ['Sex-typed behaviour', 'Behaviour that a society sees as typical or more appropriate for one sex.'],
      ['Delayed imitation', 'Copying an observed action after time has passed and the model is no longer present.'],
      ['Imitative physical aggression', 'Copying an aggressive action the adult showed, such as hitting the doll with the mallet.'],
      ['Imitative verbal aggression', 'Repeating an aggressive phrase the adult used.'],
      ['Partial imitation', 'Copying only part of the model’s behaviour. One example was sitting on the doll without hitting it.'],
      ['Non-imitative aggression', 'Aggressive actions or words that the child did not copy from the adult model.'],
    ],
    fagen: [
      ...learningTerms,
      ['Primary reinforcer', 'A reward that meets a biological need, such as food or water. In this study, it was chopped banana.'],
      ['Secondary reinforcer', 'Something that becomes rewarding through association with a primary reinforcer. The elephants learned to associate the whistle with banana.'],
      ['Secondary positive reinforcement', 'Using a learned reward to increase a behaviour. In this study, the trainer used a whistle to mark the correct action and followed it with banana.', 'SPR'],
      ['Trunk wash', 'A way to collect a fluid sample from an elephant’s trunk for health testing. The elephant blows the fluid into a container.'],
      ['Mahout', 'A person who looks after and handles an elephant.', 'mahouts'],
      ['Juvenile', 'A young elephant that has not reached adulthood.', 'juveniles'],
      ['Free contact', 'The trainer and elephant work without a barrier between them.'],
      ['Cue', 'A signal that tells the elephant which action to perform.', 'cues'],
      ['Offer', 'One chance to perform an action after the trainer gives a cue.', 'offers'],
      ['Luring', 'Using a reward to guide the elephant into a desired movement or position.'],
      ['Capturing', 'Rewarding an action the elephant does on its own, so it repeats that action.'],
      ['Shaping', 'Reinforcing actions that get progressively closer to the target behaviour. For example, the trainer rewarded progressively stronger blows.'],
      ['Successive approximations', 'The steps in shaping that come progressively closer to the target behaviour.'],
      ['Behavioural chaining', 'Linking separately learned actions in order so they can be performed as one routine.', 'chaining'],
      ['Behavioural chain', 'A sequence of linked actions, such as putting the trunk in the bucket and then blowing.'],
      ['Desensitisation', 'Reducing a reaction through gradual exposure. The trainer brought the syringe closer in steps until the elephant tolerated it.', 'desensitization'],
      ['Counterconditioning', 'Replacing a learned reaction to a stimulus with a different learned reaction, such as becoming calm around something that once caused fear.'],
    ],
    saavedra: [
      ...learningTerms,
      ['Disgust', 'A strong feeling that something is gross or unpleasant and you want to avoid it. In this study, the feel and smell of buttons made the boy feel disgusted.', 'disgusted', 'disgusting'],
      ['Fear', 'The feeling that arises when something seems threatening or dangerous.'],
      ['Distress', 'Emotional upset or discomfort. The boy rated how upset he felt in different situations involving buttons.'],
      ['Specific phobia', 'Intense, lasting fear or anxiety about a particular object or situation. The reaction is stronger than the actual danger and can lead to avoidance.', 'phobia'],
      ['Classical conditioning', 'Learning by associating two stimuli. After being paired with something that already produces a response, a previously neutral stimulus can produce a learned response on its own.'],
      ['Expectancy learning', 'A type of classical conditioning in which a previously neutral stimulus becomes a signal for a threatening outcome. The person feels afraid because they expect that outcome.'],
      ['Evaluative learning', 'A type of classical conditioning in which a previously neutral stimulus comes to be seen negatively and produces an unpleasant emotion. In this case, the boy found buttons unpleasant without expecting them to harm him.'],
      ['Avoidance', 'Staying away from something that causes distress. In this study, the boy avoided buttons and things that had touched them.', 'avoiding'],
      ['Neutral stimulus', 'Something that did not originally trigger the reaction. Before the incident, buttons did not upset him.', 'NS'],
      ['Unconditioned stimulus', 'Something that naturally triggers a reaction. The sudden spill in class may have triggered distress.', 'UCS'],
      ['Unconditioned response', 'An automatic reaction to an unconditioned stimulus. In the study’s explanation, this was the distress the boy felt when the buttons spilled.', 'UCR'],
      ['Conditioned stimulus', 'Something that used to be neutral but now prompts a reaction through association. In this explanation, buttons alone came to upset the boy.', 'CS'],
      ['Conditioned response', 'The learned reaction to a conditioned stimulus. In this explanation, the boy’s distress at seeing or touching buttons was the learned reaction.', 'CR'],
      ['DSM-IV', 'The diagnostic manual that gave the criteria used to assess whether the boy had a specific phobia.'],
      ['Hierarchy', 'A list ordered by level. Here, it ranks tasks from least to most upsetting.'],
      ['Positive reinforcement', 'The boy’s mother gave him a reward when he completed a task involving buttons, encouraging him to try again.'],
      ['Negative reinforcement', 'Avoiding buttons could make the boy feel less anxious. That relief could make him more likely to avoid buttons next time.'],
      ['Contingency management', 'Making a reward depend on completing a target behaviour. Here, the boy’s mother rewarded him when he successfully completed an exposure task.'],
      ['Behavioural exposure', 'Gradually facing the object or situation that causes distress. In this study, the boy progressed from easier tasks to harder ones.'],
      ['In vivo exposure', 'Facing an object or situation that causes distress in real life. In this study, the boy handled actual buttons.'],
      ['In vivo', 'In real life. An in vivo task involves actually doing it.'],
      ['Imagery exposure', 'Imagining a distressing situation in detail as part of treatment. The boy pictured situations involving buttons and talked about his reactions.'],
      ['Imagery', 'Picturing a situation in your mind.'],
      ['Cognitive restructuring', 'Re-examining thoughts or beliefs that contribute to distress. The boy talked through his reactions and reconsidered his impressions of buttons.'],
    ],
  };

  function normalise(text) {
    return text.toLowerCase().trim()
      .replace(/[‐‑–—]/g, '-')
      .replace(/\s+\([a-z/-]+\)[.!?]?$/, '')
      .replace(/^[^a-z]+|[^a-z]+$/g, '')
      .replace(/['’]s$/, '')
      .replace(/\s+/g, ' ');
  }

  function markTerms(notes, entries, oncePerSection = false) {
    const alternatives = Array.from(entries.keys())
      .sort((left, right) => right.length - left.length)
      .map(label => label.replace(/[^a-z0-9 -]/g, '\\$&').replaceAll('-', '[-‐‑–—]').replaceAll(' ', '\\s+'));
    const matcher = new RegExp('(?<![\\w‐‑-])(?:' + alternatives.join('|') + ')(?![\\w‐‑-])', 'gi');
    const walker = document.createTreeWalker(notes, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    for (let node = walker.nextNode(); node; node = walker.nextNode()) textNodes.push(node);

    const markedBySection = new Map();
    for (const node of textNodes) {
      const text = node.data;
      let matches = Array.from(text.matchAll(matcher));
      if (oncePerSection && matches.length) {
        if (node.parentElement.closest('h2, table')) continue;
        const section = node.parentElement.closest('section');
        if (!markedBySection.has(section)) markedBySection.set(section, new Set());
        const seen = markedBySection.get(section);
        matches = matches.filter(([word]) => {
          const meaning = entries.get(normalise(word));
          if (seen.has(meaning)) return false;
          seen.add(meaning);
          return true;
        });
      }
      if (!matches.length) continue;
      const marked = document.createDocumentFragment();
      let start = 0;
      for (const match of matches) {
        const word = match[0];
        marked.append(text.slice(start, match.index));
        const term = document.createElement('span');
        term.className = 'glossary-term';
        term.dataset.glossaryTerm = normalise(word);
        term.tabIndex = 0;
        term.setAttribute('role', 'button');
        term.setAttribute('aria-haspopup', 'dialog');
        term.setAttribute('aria-expanded', 'false');
        term.setAttribute('aria-controls', 'learning-definition');
        term.textContent = word;
        marked.append(term);
        start = match.index + word.length;
      }
      marked.append(text.slice(start));
      node.replaceWith(marked);
    }
  }

  function attach(notes, studyId) {
    const entries = new Map();
    for (const [term, meaning, ...aliases] of [...shared, ...byStudy[studyId]]) {
      for (const label of [term, ...aliases]) entries.set(normalise(label), meaning);
    }
    markTerms(notes, entries, ['andrade', 'baron', 'pozzulo', 'milgram', 'perry', 'piliavin'].includes(studyId));

    const panel = document.createElement('aside');
    panel.className = 'learning-definition';
    panel.id = 'learning-definition';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-labelledby', 'definition-term');
    panel.setAttribute('aria-describedby', 'definition-meaning');
    panel.hidden = true;
    panel.innerHTML = `
      <button class="definition-close" type="button" aria-label="Close definition">×</button>
      <strong class="definition-term" id="definition-term"></strong>
      <p class="definition-meaning" id="definition-meaning"></p>`;
    notes.after(panel);

    const heading = panel.querySelector('.definition-term');
    const body = panel.querySelector('.definition-meaning');
    const closeButton = panel.querySelector('.definition-close');
    const controller = new AbortController();
    const options = {signal: controller.signal};
    let activeTerm;
    let positionFrame;

    function close(restoreFocus = false) {
      if (!activeTerm) return;
      activeTerm.setAttribute('aria-expanded', 'false');
      if (restoreFocus) activeTerm.focus({preventScroll: true});
      activeTerm = null;
      panel.hidden = true;
    }

    function position() {
      if (!activeTerm) return;
      const anchor = activeTerm.getBoundingClientRect();
      const headerBottom = document.querySelector('.site-header').getBoundingClientRect().bottom;
      const {clientWidth, clientHeight} = document.documentElement;
      const gap = 10;
      const topEdge = Math.max(0, headerBottom) + gap;
      const bottomEdge = clientHeight - gap;
      if (anchor.bottom <= headerBottom || anchor.top >= clientHeight || bottomEdge <= topEdge) {
        close();
        return;
      }

      panel.style.maxHeight = `${bottomEdge - topEdge}px`;
      const {width, height} = panel.getBoundingClientRect();
      const below = anchor.bottom + gap;
      const above = anchor.top - gap - height;
      // Prefer below the term. Flip to the space above if the card fits better there.
      const useAbove = below + height > bottomEdge &&
        (above >= topEdge || anchor.top - topEdge > bottomEdge - anchor.bottom);
      panel.style.top = `${Math.max(topEdge, Math.min(useAbove ? above : below, bottomEdge - height))}px`;
      panel.style.left = `${Math.max(gap, Math.min(anchor.left, clientWidth - width - gap))}px`;
    }

    function schedulePosition() {
      if (!activeTerm || positionFrame) return;
      positionFrame = requestAnimationFrame(() => {
        positionFrame = null;
        position();
      });
    }

    function open(term) {
      if (term === activeTerm) {
        close(true);
        return;
      }
      const meaning = entries.get(term.dataset.glossaryTerm);
      if (!meaning) return;
      close();
      activeTerm = term;
      term.setAttribute('aria-expanded', 'true');
      heading.textContent = term.textContent;
      body.textContent = meaning;
      panel.hidden = false;
      position();
      if (!panel.hidden) closeButton.focus({preventScroll:true});
    }

    notes.addEventListener('click', event => {
      const term = event.target.closest('[data-glossary-term]');
      if (term && window.getSelection()?.isCollapsed !== false) open(term);
    }, options);
    notes.addEventListener('keydown', event => {
      const term = event.target.closest('[data-glossary-term]');
      if (!term || !['Enter', ' '].includes(event.key)) return;
      event.preventDefault();
      open(term);
    }, options);
    document.addEventListener('click', event => {
      if (activeTerm && !panel.contains(event.target) && !activeTerm.contains(event.target)) close();
    }, options);
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') close(true);
    }, options);
    window.addEventListener('scroll', schedulePosition, {...options, passive: true});
    window.addEventListener('resize', schedulePosition, options);
    closeButton.addEventListener('click', () => close(true), options);

    return () => {
      cancelAnimationFrame(positionFrame);
      controller.abort();
      panel.remove();
    };
  }

  return {attach};
})();
