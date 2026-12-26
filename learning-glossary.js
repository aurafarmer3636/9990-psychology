const learningGlossary = (() => {
  const shared = [
    ['Operant conditioning', 'Learning from what happens after you do something. A reward can make you more likely to do it again.'],
    ['Reinforcement', 'A consequence that makes a behaviour happen more often.', 'reinforcer', 'reinforcers'],
    ['Positive reinforcement', 'Giving something the learner wants after a behaviour so it happens more often.'],
    ['Negative reinforcement', 'Taking away or avoiding something unpleasant so a behaviour happens more often.'],
    ['Punishment', 'A consequence that makes a behaviour happen less often.'],
    ['Stimulus', 'Something that triggers a response, such as a sound, sight or touch.', 'stimuli'],
    ['Response', 'What someone does or feels after experiencing a stimulus.', 'responses'],
    ['Opportunity sampling', 'Choosing participants who are available when the study is being organised.', 'opportunity sample'],
    ['Control group', 'A group used for comparison. It does not receive the main treatment or experience being tested.', 'control condition'],
    ['Controls', 'Things researchers keep the same so they can make a fair comparison.', 'control'],
    ['Controlled observation', 'Watching behaviour in a situation the researchers have arranged.'],
    ['Structured observation', 'Watching behaviour and recording it using categories decided in advance.', 'structured', 'behavioural checklist', 'behavioral checklist'],
    ['Independent variable', 'The factor researchers change to see if it affects the outcome.', 'IV', 'IVs', 'independent variables'],
    ['Dependent variable', 'The outcome researchers measure to see whether it changes.', 'DV', 'DVs', 'dependent variables'],
    ['Quantitative data', 'Information recorded as numbers, such as scores, counts or ratings.', 'quantitative', 'quantitative results'],
    ['Qualitative data', 'Information that describes what happened, such as people’s comments or observations written in words.', 'qualitative', 'qualitative results', 'qualitative finding'],
    ['Statistically significant', 'A result that would be unlikely if there were really no difference or relationship.', 'significantly', 'significant'],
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
      ['Attention', 'Noticing what the person you are watching does.'],
      ['Retention', 'Remembering the behaviour once the person you watched has left.'],
      ['Reproduction', 'Being able to perform the behaviour you saw.'],
      ['Motivation', 'Having a reason to copy the behaviour.'],
      ['Vicarious reinforcement', 'Seeing someone else rewarded for a behaviour makes you more likely to copy it.', 'vicarious'],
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
      ['Observer bias', 'When what an observer expects to see affects what they record.', 'bias'],
      ['Composite score', 'One score made by adding together several ratings.'],
    ],
    fagen: [
      ['Reinforcement', 'The elephants were more likely to repeat an action when the trainer marked it with a whistle and rewarded it with banana.', 'reinforce', 'reinforced'],
      ['Primary reinforcer', 'A reward that meets a basic need. In this study it was chopped banana.'],
      ['Secondary reinforcer', 'Something that becomes rewarding because it is linked to a reward. The elephants learned that the whistle was followed by banana.'],
      ['Secondary positive reinforcement', 'The whistle marked the desired action. The banana reward that followed made the elephants more likely to repeat it.', 'SPR'],
      ['Trunk wash', 'A way to collect a sample for a health test. An elephant holds fluid in its trunk and then blows it into a container.'],
      ['Mahout', 'A person who looks after and handles an elephant.', 'mahouts'],
      ['Juvenile', 'A young elephant that has not reached adulthood.', 'juveniles'],
      ['Docile', 'Calm and fairly easy for a handler to work with.'],
      ['Free contact', 'The trainer and elephant work without a barrier between them.'],
      ['Cue', 'A signal that tells the elephant which action to perform.', 'cues'],
      ['Offer', 'One chance to perform an action after the trainer gives a cue.', 'offers'],
      ['Luring', 'Using a reward to guide the elephant into the right position.'],
      ['Capturing', 'Rewarding an action the elephant does on its own, so it repeats that action.'],
      ['Shaping', 'Rewarding small steps towards a target behaviour, such as making each blow a little stronger.', 'successive approximations'],
      ['Behavioural chaining', 'Joining separately learned actions into one sequence, such as putting the trunk in the bucket and then blowing.', 'chaining', 'behavioural chain'],
      ['Desensitisation', 'Getting the elephant used to the syringe a little at a time so it no longer reacts as strongly to it.', 'desensitization'],
      ['Counterconditioning', 'Pairing the syringe with a reward to help change how the elephant responds to it.'],
      ['Aversive stimuli', 'Things the elephant finds unpleasant and wants to avoid.', 'aversive stimulus', 'aversive'],
      ['Deprivation', 'Going without something the animal needs, such as food or water.'],
      ['Saline', 'Water with salt dissolved in it.'],
    ],
    saavedra: [
      ['Disgust', 'A strong feeling that something is gross or unpleasant and you want to avoid it. In this study, the feel and smell of buttons made the boy feel disgusted.', 'disgusted', 'disgusting'],
      ['Fear', 'Feeling afraid because you expect something bad to happen.'],
      ['Distress', 'How upset or uncomfortable the boy felt. His rating could reflect both fear and disgust.'],
      ['Specific phobia', 'A strong, lasting fear or distress tied to one thing or situation, leading the person to avoid it. Here, it was buttons.', 'phobia'],
      ['Classical conditioning', 'Learning to link two things. In this case, the boy may have learned to link buttons with the distressing classroom incident.'],
      ['Expectancy learning', 'Learning to expect something bad when you see or encounter a particular thing.', 'expectancy'],
      ['Evaluative learning', 'Learning to see something as good or bad. The boy came to see buttons as disgusting even when he did not expect them to hurt him.', 'evaluative'],
      ['Avoidance', 'Staying away from buttons, or things that touched them, to feel less upset.', 'avoiding'],
      ['Neutral stimulus', 'Something that did not originally trigger the reaction. Before the incident, buttons did not upset him.', 'NS'],
      ['Unconditioned stimulus', 'Something that naturally triggers a reaction. The sudden spill in class may have triggered distress.', 'UCS'],
      ['Unconditioned response', 'The reaction that happens without learning. Here, it was the distress when buttons spilled onto him.', 'UCR'],
      ['Conditioned stimulus', 'Something that triggers a reaction after learning. Buttons alone began to upset him.', 'CS'],
      ['Conditioned response', 'A reaction that is learned. Here, seeing or touching buttons could bring on fear or disgust.', 'CR'],
      ['Case study', 'An in-depth investigation of one case. The researchers followed one boy and his treatment closely.', 'clinical case study'],
      ['Feelings Thermometer', 'A scale the boy used to rate his distress from 0 for none to 8 for the strongest distress.'],
      ['ADIS-C/P', 'An interview used to assess anxiety in children. The researchers interviewed both the boy and his mother.'],
      ['DSM-IV', 'The diagnostic manual that gave the criteria used to assess whether the boy had a specific phobia.'],
      ['Open question', 'A question the person answers in their own words.', 'open questions'],
      ['Closed rating scale', 'A scale with set answers. The boy chose a distress rating from 0 to 8.'],
      ['Disgust and fear hierarchy', 'A list of situations involving buttons, arranged from least to most upsetting.', 'hierarchy'],
      ['Positive reinforcement', 'The boy’s mother gave him a reward when he completed a task involving buttons, encouraging him to try again.'],
      ['Negative reinforcement', 'Avoiding buttons could make the boy feel less anxious. That relief could make him more likely to avoid buttons next time.'],
      ['Contingency management', 'Giving a reward only after a specific behaviour. The boy’s mother rewarded him after he completed each agreed exposure.', 'contingency'],
      ['Behavioural exposure', 'Facing a feared object in real life, starting with a less upsetting task. The boy handled actual buttons.', 'in vivo', 'in vivo exposure'],
      ['Imagery exposure', 'Imagining a distressing situation in detail. The boy pictured the buttons and described how the image made him feel.', 'imagery'],
      ['Cognitive restructuring', 'Learning to rethink upsetting ideas about something. The boy reconsidered thoughts he had about buttons.'],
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
