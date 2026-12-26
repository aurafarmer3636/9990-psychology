const learningGlossary = (() => {
  const shared = [
    ['Operant conditioning', 'Learning through the consequences of a behaviour. Reinforcement makes the behaviour more likely to happen again, and punishment makes it less likely.'],
    ['Reinforcement', 'When what happens after a behaviour makes it more likely to happen again.'],
    ['Reinforcer', 'A consequence that makes the behaviour it follows more likely to happen again.', 'reinforcers'],
    ['Positive reinforcement', 'Giving something the learner wants after a behaviour so it happens more often.'],
    ['Negative reinforcement', 'Taking away or avoiding something unpleasant so a behaviour happens more often.'],
    ['Punishment', 'A consequence that makes a behaviour happen less often.'],
    ['Stimulus', 'Something that triggers a response, such as a sound, sight or touch.', 'stimuli'],
    ['Response', 'What someone does or feels after experiencing a stimulus.', 'responses'],
    ['Opportunity sampling', 'Choosing participants who are available when the study is being organised.', 'opportunity sample'],
    ['Control group', 'The participants in the control condition, whose results are used for comparison.'],
    ['Control condition', 'The condition used for comparison. It leaves out the treatment or experience being tested.'],
    ['Controls', 'Steps researchers take to keep other factors from affecting the results. For example, they can keep instructions the same for everyone.'],
    ['Controlled observation', 'Watching behaviour in a situation the researchers have arranged.'],
    ['Structured observation', 'Watching behaviour and recording it using categories decided in advance.'],
    ['Behavioural checklist', 'A list of specific actions that observers use to record the behaviours they see.', 'behavioral checklist'],
    ['Independent variable', 'The factor researchers change to see if it affects the outcome.', 'IV', 'IVs', 'independent variables'],
    ['Dependent variable', 'The outcome researchers measure to see whether it changes.', 'DV', 'DVs', 'dependent variables'],
    ['Quantitative data', 'Information recorded as numbers, such as scores, counts or ratings.', 'quantitative', 'quantitative results'],
    ['Qualitative data', 'Information that describes what happened, such as people’s comments or observations written in words.', 'qualitative', 'qualitative results', 'qualitative finding'],
    ['Validity', 'How well a study or measure tests what it is meant to test.'],
    ['Ecological validity', 'How well the study reflects what people or animals do in everyday situations.'],
    ['Reliability', 'How consistently the same thing is measured.'],
    ['Replicability', 'How easily other researchers can repeat the study using the same methods.', 'replicate', 'replication'],
    ['Generalisability', 'How well the findings apply to people, animals or settings beyond those studied.', 'generalise', 'generalisation'],
    ['Subjectivity', 'Being influenced by someone’s personal feelings or judgement.', 'subjective'],
    ['Informed consent', 'Agreeing to take part after being told what the study or treatment involves.', 'valid consent'],
    ['Confidentiality', 'Keeping a participant’s personal details private.'],
    ['Debriefing', 'Explaining the study to participants after it ends, including anything they were not told at the start.'],
    ['Nature versus nurture', 'The question of how much behaviour is shaped by biology and how much by experience.', 'nature vs nurture'],
    ['Individual explanation', 'Explaining behaviour through characteristics of the person or animal, such as age or previous experience.', 'individual factor'],
    ['Situational explanation', 'Explaining behaviour through what is happening around the person or animal.', 'situational factor'],
  ];

  const byStudy = {
    bandura: [
      ['Social learning theory', 'We can learn by watching what others do and copying their behaviour later.', 'social learning', 'observational learning'],
      ['Model', 'The adult the child watched. Some children saw an adult acting aggressively towards the doll, and others saw an adult playing quietly.', 'adult model', 'role model', 'modelling'],
      ['Imitation', 'Copying something you saw or heard another person do.', 'imitative', 'imitate'],
      ['Aggression', 'Behaviour aimed at hurting someone physically or emotionally. The study recorded aggressive acts and words during play.', 'aggressive'],
      ['Attention', 'Paying attention to the model’s behaviour so you can learn from it.'],
      ['Retention', 'Storing what the model did in long-term memory so you can recall it later.'],
      ['Reproduction', 'Being able to copy the behaviour you watched and remembered.'],
      ['Motivation', 'Having a reason to copy the behaviour, such as expecting a reward.'],
      ['Vicarious reinforcement', 'Seeing someone else get rewarded for a behaviour can make you more likely to copy it.'],
      ['Sex-typed behaviour', 'Behaviour that people in a society expect more from boys or girls, or from men or women.', 'sex-typed'],
      ['Independent measures', 'Each child took part in just one condition. The researchers compared children who had different experiences.'],
      ['Matched participants', 'The researchers grouped children with similar starting aggression scores, then put them in different conditions.', 'matched pairs', 'matched pairs design', 'triplets'],
      ['Aggression arousal', 'The children first played with appealing toys, then had to stop. This made them mildly frustrated before their behaviour was observed.', 'arousal'],
      ['Delayed imitation', 'Copying the model after the model has left.', 'test for delayed imitation'],
      ['Imitative physical aggression', 'Copying an aggressive action the adult showed, such as hitting the doll with the mallet.'],
      ['Imitative verbal aggression', 'Repeating an aggressive phrase the adult used.'],
      ['Partial imitation', 'Copying part of what the adult did, such as using the mallet on another object.'],
      ['Non-imitative aggression', 'Acting aggressively in a way the adult had not shown.', 'non-imitative'],
      ['Inter-rater reliability', 'How closely two people’s scores agree when they record the same behaviour.', 'inter-observer reliability', 'inter-rater', 'inter-observer'],
      ['Observer bias', 'When an observer’s expectations or judgement influence how they record behaviour.'],
      ['Composite score', 'One score made by adding together several ratings.'],
    ],
    fagen: [
      ['Reinforcement', 'Making an action more likely to happen again. In Fagen’s study, the trainer followed a correct action with a whistle and banana.', 'reinforce', 'reinforced'],
      ['Primary reinforcer', 'A reward that meets a basic need. In this study it was chopped banana.'],
      ['Secondary reinforcer', 'Something that gains its reinforcing effect by being paired with a primary reinforcer. The elephants learned to associate the whistle with banana.'],
      ['Secondary positive reinforcement', 'Using a learned reinforcer to increase a behaviour. After pairing the whistle with banana, the trainer blew the whistle as soon as the elephant performed the correct action.', 'SPR'],
      ['Trunk wash', 'A way to collect a sample for a health test. An elephant holds fluid in its trunk and then blows it into a container.'],
      ['Mahout', 'A person who looks after and handles an elephant.', 'mahouts'],
      ['Juvenile', 'A young elephant that has not reached adulthood.', 'juveniles'],
      ['Free contact', 'The trainer and elephant work without a barrier between them.'],
      ['Cue', 'A signal that tells the elephant which action to perform.', 'cues'],
      ['Offer', 'One chance to perform an action after the trainer gives a cue.', 'offers'],
      ['Luring', 'Using a reward to guide the elephant into the right position.'],
      ['Capturing', 'Rewarding an action the elephant does on its own, so it repeats that action.'],
      ['Shaping', 'Reinforcing actions that get progressively closer to the target behaviour. For example, the trainer rewarded progressively stronger blows.'],
      ['Successive approximations', 'The steps in shaping that come progressively closer to the target behaviour.'],
      ['Behavioural chaining', 'Joining separately learned actions into one sequence, such as putting the trunk in the bucket and then blowing.', 'chaining', 'behavioural chain'],
      ['Desensitisation', 'Getting the elephant used to the syringe a little at a time so it no longer reacts as strongly to it.', 'desensitization'],
      ['Counterconditioning', 'Replacing one learned response with another. For example, a stimulus that used to cause fear can come to produce a calmer response.'],
      ['Aversive stimuli', 'Things the elephant finds unpleasant and wants to avoid.', 'aversive stimulus', 'aversive'],
      ['Deprivation', 'Going without something the animal needs, such as food or water.'],
    ],
    saavedra: [
      ['Disgust', 'A strong feeling that something is gross or unpleasant and you want to avoid it. In this study, the feel and smell of buttons made the boy feel disgusted.', 'disgusted', 'disgusting'],
      ['Fear', 'Feeling afraid of a perceived threat. In expectancy learning, seeing a particular object can bring on fear because the person expects something bad to happen.'],
      ['Distress', 'How upset or uncomfortable the boy felt in a situation involving buttons. He rated this using the Feelings Thermometer.'],
      ['Specific phobia', 'A strong, lasting fear or anxiety tied to one object or situation that poses little real danger. It can lead the person to avoid it. In this study, the object was buttons.', 'phobia'],
      ['Classical conditioning', 'Learning by associating two stimuli. After being paired with something that already produces a response, a previously neutral stimulus can produce a learned response on its own.'],
      ['Expectancy learning', 'A type of classical conditioning in which a previously neutral stimulus becomes a signal for a threatening outcome. The person feels afraid because they expect that outcome.'],
      ['Evaluative learning', 'A type of classical conditioning in which a previously neutral stimulus comes to be seen negatively and produces an unpleasant emotion. In this case, the boy found buttons unpleasant without expecting them to harm him.'],
      ['Avoidance', 'Staying away from buttons, or things that touched them, to feel less upset.', 'avoiding'],
      ['Neutral stimulus', 'Something that did not originally trigger the reaction. Before the incident, buttons did not upset him.', 'NS'],
      ['Unconditioned stimulus', 'Something that naturally triggers a reaction. The sudden spill in class may have triggered distress.', 'UCS'],
      ['Unconditioned response', 'The reaction that happens without learning. Here, it was the distress when buttons spilled onto him.', 'UCR'],
      ['Conditioned stimulus', 'Something that triggers a reaction after learning. Buttons alone began to upset him.', 'CS'],
      ['Conditioned response', 'A reaction that is learned. Here, seeing or touching buttons could bring on fear or disgust.', 'CR'],
      ['Case study', 'An in-depth investigation of one case. The researchers followed one boy and his treatment closely.', 'clinical case study'],
      ['Feelings Thermometer', 'A scale the boy used to rate his distress from 0 for none to 8 for the strongest distress.'],
      ['ADIS-C/P', 'Anxiety Disorders Interview Schedule for DSM-IV, Child and Parent versions. The researchers used it to assess the boy’s symptoms by interviewing him and his mother.'],
      ['DSM-IV', 'The diagnostic manual that gave the criteria used to assess whether the boy had a specific phobia.'],
      ['Open question', 'A question the person answers in their own words.', 'open questions'],
      ['Closed rating scale', 'A scale with set answers. The boy chose a distress rating from 0 to 8.'],
      ['Disgust and fear hierarchy', 'A list of situations involving buttons, arranged from least to most upsetting.', 'hierarchy'],
      ['Positive reinforcement', 'The boy’s mother gave him a reward when he completed a task involving buttons, encouraging him to try again.'],
      ['Negative reinforcement', 'Avoiding buttons could make the boy feel less anxious. That relief could make him more likely to avoid buttons next time.'],
      ['Contingency management', 'Making a reward depend on completing a target behaviour. Here, the boy’s mother rewarded him when he successfully completed an exposure task.'],
      ['Behavioural exposure', 'Facing a feared object in real life, starting with a less upsetting task. The boy handled actual buttons.', 'in vivo', 'in vivo exposure'],
      ['Imagery exposure', 'Imagining a distressing situation in detail. The boy pictured the buttons and described how the image made him feel.', 'imagery'],
      ['Cognitive restructuring', 'Re-examining thoughts or beliefs that contribute to distress. The boy talked through his reactions and reconsidered his impressions of buttons.'],
      ['Self-report', 'Information a person gives about their own experience, such as the boy’s ratings of his distress.', 'self-reported'],
      ['Triangulation', 'Using more than one type of evidence to understand the same thing, such as watching the boy handle buttons and asking how he felt.'],
      ['Demand characteristics', 'Clues about what researchers expect that may change how a participant responds.'],
      ['Longitudinal evidence', 'Evidence collected over time. The researchers checked how the boy was doing months after treatment.'],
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

  function markTerms(notes, entries) {
    const alternatives = Array.from(entries.keys())
      .sort((left, right) => right.length - left.length)
      .map(label => label.replace(/[^a-z0-9 -]/g, '\\$&').replaceAll('-', '[-‐‑–—]').replaceAll(' ', '\\s+'));
    const matcher = new RegExp('(?<![\\w‐‑-])(?:' + alternatives.join('|') + ')(?![\\w‐‑-])', 'gi');
    const walker = document.createTreeWalker(notes, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    for (let node = walker.nextNode(); node; node = walker.nextNode()) textNodes.push(node);

    for (const node of textNodes) {
      const text = node.data;
      const matches = Array.from(text.matchAll(matcher));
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
      for (const label of [term, ...aliases]) entries.set(normalise(label), {term, meaning});
    }
    markTerms(notes, entries);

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
      const entry = entries.get(term.dataset.glossaryTerm);
      if (!entry) return;
      close();
      activeTerm = term;
      term.setAttribute('aria-expanded', 'true');
      heading.textContent = entry.term;
      body.textContent = entry.meaning;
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
