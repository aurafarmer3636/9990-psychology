const investigationGuide = (() => {
  const examples = [
    {
      method: 'Correlation',
      task: 'Is time spent on social media related to how much students walk?',
      plan: [
        ['Two co-variables', 'I would measure each student’s time on social media and walking activity over the same seven days. Students would follow their usual routines.'],
        ['First measure', 'Before the week begins, I would give everyone the same list of social media apps. I would add up the minutes shown for those apps in each phone’s screen-time log from Monday to Sunday.'],
        ['Second measure', 'Each student would wear the same model of step counter on their wrist during waking hours. I would total their seven daily step counts and pair this number with their minutes of social media use. Both measures are quantitative.'],
        ['Relationship', 'On a scatter graph, each dot would represent one student, with minutes on the horizontal axis and steps on the vertical axis. A downward trend would mean that students who spent longer on social media generally walked less. An upward trend would indicate a positive correlation. A scattered cloud with no clear trend would suggest little or no linear relationship.']
      ],
      tip: 'The closer the dots lie to a straight line, the stronger the linear relationship. Even a strong correlation cannot show that using social media causes a change in walking.',
      follow: 'Explain one practical strength and one practical limitation of measuring social media use this way.',
      points: [
        ['Strength', 'The phone already records minutes in the background, so students have no daily diary to complete during the week.'],
        ['Limitation', 'Different phone models store app totals in different menus. Finding and adding the correct entries for every student could take a long time.']
      ]
    },
    {
      method: 'Experiment',
      task: 'Use independent measures to test whether background music affects word recall.',
      plan: [
        ['Independent variable', 'In a laboratory, one group would study a list while an instrumental track plays through headphones at 60 decibels. The other would wear identical headphones in silence.'],
        ['Design', 'I would use a random number generator to allocate each person to just one condition. This is an independent measures design.'],
        ['Controls', 'Everyone would see the same 20 nouns in the same order, each for three seconds, on the same screen. I would read the same instructions and stop the audio when the final word disappears.'],
        ['Dependent variable', 'Everyone would then have 60 seconds in silence to write down as many words as they remember. I would award one point per correct word, ignoring repetitions. I would compare the mean recall scores out of 20 for the two groups.']
      ],
      tip: 'For a field experiment, name the everyday setting and explain how you would change the independent variable there. Watching a routine in a café alone does not make it an experiment.',
      follow: 'Explain one advantage and one disadvantage of this design compared with repeated measures.',
      points: [
        ['Advantage', 'Each person sees the list only once. With repeated measures, seeing the same words a second time could improve recall through practice, regardless of the music.'],
        ['Disadvantage', 'One group could contain more people with strong memories by chance. This could explain a difference in scores. Repeated measures would compare the same people in both conditions.']
      ]
    },
    {
      method: 'Observation',
      task: 'Use an overt observation to study phone use while friends talk in a café.',
      plan: [
        ['Awareness', 'I would tell each pair that observers will record their behaviour. I would allow five minutes for them to get used to the observers before recording begins.'],
        ['Observer role', 'Two non-participant observers would sit at a nearby table where both can see the pair. Neither would join the conversation.'],
        ['Setting', 'This would be naturalistic. Friends would talk as usual in their regular café without a script or instructions to use a phone.'],
        ['Behavioural categories', 'In this structured observation, both observers would watch the same person. Every 15 seconds for ten minutes, each would independently record one category at the signal. They would record “looking at phone” if the person’s gaze is on the screen, “looking at friend” if directed at the friend’s face, or “other” for any other visible behaviour.'],
        ['Recording and reliability', 'I would count how many of the 40 samples were coded as “looking at phone” and calculate the percentage of samples in which both observers chose the same category. I would compare their sheets only after recording ends.']
      ],
      tip: 'If the question specifies overt observation, keep people aware throughout. Time sampling estimates the proportion of moments spent on the phone. It cannot count every separate phone check.',
      follow: 'Explain a weakness of this overt procedure and suggest how to reduce it.',
      points: [
        ['Weakness', 'Friends who know they are being watched may put their phones away to seem polite. The recorded phone use could be lower than usual, reducing validity.'],
        ['Improvement', 'I would extend the settling-in period to 15 minutes before scoring. This gives the pair more time to resume their normal conversation while keeping the observation overt.']
      ]
    },
    {
      method: 'Questionnaire',
      task: 'Use a questionnaire to compare how happy adults feel while playing different sports.',
      plan: [
        ['Technique', 'I would send an online questionnaire immediately after each person’s latest sports session. Everyone would see the same questions in the same order and answer about that session only.'],
        ['Closed questions', 'I would ask “Which sport did you just play?” with options for football, tennis, swimming and other, with space to name it. Then I would ask “How happy did you feel during that session?” on a scale from 1 (very unhappy) to 5 (very happy).'],
        ['Open question', 'I would ask “What about that session affected how you felt?” and provide a text box so adults could explain their answer in their own words.'],
        ['Scoring and interpretation', 'I would group responses by sport and compare the median happiness ratings. Higher ratings indicate greater happiness during play. I would code the written answers into themes such as companionship, counting “being with friends” under companionship. I would compare how often each theme occurs across sports.']
      ],
      tip: 'The rating is quantitative, but it is still a personal judgement. The open response gives qualitative detail. A difference between sports cannot establish which sport caused greater happiness.',
      follow: 'Explain one strength and one weakness of the happiness scale.',
      points: [
        ['Strength', 'Everyone uses the same five options and endpoints. The researcher can compare ratings across sports without deciding how to convert different descriptions into numbers.'],
        ['Weakness', 'Two people who felt equally happy may interpret the middle numbers differently. Their scores could suggest a difference in happiness that they did not experience.']
      ]
    },
    {
      method: 'Interview',
      task: 'Plan a semi-structured interview about what viewers remember from an advert.',
      plan: [
        ['Format and technique', 'I would interview each viewer individually, face to face, immediately after showing the same 30-second advert. I would use a fixed set of opening questions and allow follow-up questions based on each reply.'],
        ['Open question and probe', 'I would begin with “What do you remember seeing in the advert?” If a viewer mentioned a cyclist, I would ask “What else do you remember about the cyclist?” I would record their exact words.'],
        ['Closed question', 'After free recall I would ask “Was the final screen blue, green or yellow?” Everyone would hear the same options in the same order.'],
        ['Scoring', 'I would award one point for a correct colour and zero otherwise. I would code the descriptions under themes such as characters and scenery. For example, “a cyclist crossed a bridge” would count under both themes. A second researcher would independently code the transcripts so we could check agreement.']
      ],
      tip: 'Show how a follow-up depends on what the person says. Asking everyone an identical list without allowing any variation would describe a structured interview.',
      follow: 'Explain one strength and one weakness of using follow-up questions here.',
      points: [
        ['Strength', 'Asking about the cyclist lets the viewer describe details that the first question missed, giving a fuller picture of what they recall.'],
        ['Weakness', 'Someone who mentions a cyclist might get more prompts than someone who mentions the bridge. Differences in detail could reflect unequal prompting, reducing comparability.']
      ]
    },
    {
      method: 'Case study',
      task: 'Investigate when one pupil doodles during lessons and how this relates to concentration.',
      plan: [
        ['Case and context', 'I would study one pupil who often draws in the margins of their exercise book. Over two school weeks I would look at what the pupil is doing when doodling starts and how well they follow the lesson.'],
        ['Observation', 'During six ordinary lessons I would record each time the pupil starts drawing shapes unrelated to the task. I would note the lesson activity and whether the pupil begins the next instruction within ten seconds. I would use the same record for instructions given when the pupil is not doodling.'],
        ['Interview', 'After each lesson I would ask the pupil privately “What were you thinking about when you drew this?” and “What did the teacher ask you to do next?” I would record their words alongside the matching observation.'],
        ['Triangulation', 'I would compare the proportion of instructions followed promptly with and without doodling. I would code the pupil’s accounts for attention to the lesson or other thoughts, then check whether the two sources agree for each episode. If the pupil recalled an instruction but acted slowly, I would consider other reasons for the delay.']
      ],
      tip: 'Give details about the case even when recruitment is excluded. Triangulation means checking evidence from different sources against each other. Explain what you would compare.',
      follow: 'Explain one limitation of using the pupil’s response speed as a measure of concentration.',
      points: [
        ['Point', 'The speed of starting a task may also depend on whether the pupil has the right materials ready.'],
        ['Effect', 'A pupil looking for a ruler could take longer than ten seconds despite listening closely. The measure could wrongly classify that episode as poor concentration, reducing validity.']
      ]
    },
    {
      method: 'Longitudinal study',
      task: 'Track changes in employees’ work stress over one year.',
      plan: [
        ['Repeated task', 'The same employees would complete an online stress diary at each assessment. At the end of each working day for five days they would answer “How stressed did you feel at work today?”'],
        ['Scoring', 'Each rating would run from 0 (no stress) to 10 (extreme stress). I would divide the sum of the five ratings by five to get a weekly mean, then compare each person’s means over time.'],
        ['Frequency and interval', 'I would collect the first diary at the start, then repeat it every three months at months 3, 6, 9 and 12. This gives five assessment weeks per employee.'],
        ['Re-contact', 'I would send each employee a reminder with their individual diary link one week before each assessment. A unique code would link the same person’s scores across the year.'],
        ['Standardisation', 'I would use identical questions, scale labels and instructions at each assessment. Everyone would complete the diary within ten minutes of finishing work so that recall time stays consistent.']
      ],
      tip: 'Leave out re-contact if the paper excludes it. If the task also specifies an experiment, include its conditions, outcome measure and design as well as the repeated schedule.',
      follow: 'Describe one strength of the diary procedure and explain why it matters.',
      points: [
        ['Describe', 'Employees report on one working day at a time, within ten minutes of finishing their shift. This short recall period reduces reliance on distant memories.'],
        ['Explain', 'If asked to summarise three months, employees might remember only one unusually stressful deadline. Recording ordinary days as well gives a more valid picture of stress during each assessment week.']
      ]
    }
  ];

  function link() {
    return '<a class="bio-launch plan-launch" href="#investigation"><span><span class="eyebrow">Paper 2 · Section B</span><strong>How to plan a study</strong>Seven worked examples with evaluation answers</span><span class="filter active">Open guide ↗</span></a>';
  }

  function lesson(example) {
    const rows = example.plan.map(([label, sentence]) =>
      `<div class="plan-line"><strong>${label}</strong><p>${sentence}</p></div>`).join('');
    const points = example.points.map(([label, sentence]) =>
      `<p><strong>${label}</strong> ${sentence}</p>`).join('');
    return `<article class="plan-paper">
      <div class="plan-task">
        <span class="eyebrow">Part (a) · Original practice task</span>
        <h3>${example.task}</h3>
      </div>
      <div class="plan-text">
        <div class="plan-bar"><strong>Worked answer</strong>
          <button type="button" class="filter" aria-controls="plan-steps" id="plan-toggle">Hide labels</button>
        </div>
        <div id="plan-steps">${rows}</div>
      </div>
      <aside><strong>Exam tip</strong> ${example.tip}</aside>
      <section class="plan-eval">
        <span class="eyebrow">Part (b) · Evaluate your plan</span>
        <h3>${example.follow}</h3>
        ${points}
      </section>
    </article>`;
  }

  function sources() {
    const base = 'https://pastpapers.co/caie/A-Level/Psychology-9990/2025-May-June/9990_s25_';
    const pdf = (url, title) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${title} ↗</a>`;
    const pair = (variant, page) => pdf(base + 'qp_' + variant + '.pdf#page=' + page,'Question paper') +
      ' · ' + pdf(base + 'ms_' + variant + '.pdf#page=25','Mark scheme');
    return `<details class="plan-sources">
      <summary>Compare past papers and mark schemes</summary>
      <div>
        <h3>May/June 2025 · 9990/21 · Q10</h3>
        <p>The task specified independent measures for a study of creative activities and sleep. The scheme looked for two clearly defined conditions, a sleep measure, explicit controls and design details. Part (b) compared independent and repeated measures.</p>
        ${pair('21',9)}
        <h3>May/June 2025 · 9990/22 · Q10</h3>
        <p>The task linked ward noise with sleep quality. The scheme looked for both co-variables, a measure of each and a way to show the relationship. In part (b), evaluating noise for one point and sleep for the other would lose credit. Both points had to address the same variable.</p>
        ${pair('22',10)}
        <h3>Further checks</h3>
        <p>${pdf('https://www.cambridgeinternational.org/Images/721433-2027-syllabus.pdf#page=51','2027 syllabus · pp. 50–51')} covers the Section B format and features for each method.</p>
        <p>${pdf('https://www.cambridgeinternational.org/Images/634527-2024-specimen-mark-scheme-paper-2.pdf#page=17','Specimen mark scheme · Q10')} excludes re-contact in the longitudinal plan. The follow-up develops one strength across two parts.</p>
        <p>${pdf('https://resources.pastpapersacademy.com/resources/mark-schemes/cambridge/a-level/psychology/2026/february/9990_m26_ms_22.pdf#page=18','February/March 2026 · 9990/22 · Q10 mark scheme')} shows how to specify two measurable co-variables and evaluate one part of the procedure.</p>
      </div>
    </details>`;
  }

  function open() {
    const view = document.getElementById('view');
    view.innerHTML = `<div class="plan-guide">
      <a class="detail-back" href="#as">← AS Level</a>
      <header>
        <span class="section-overline">Paper 2 · Research methods · Section B</span>
        <h1>How to plan a study</h1>
        <p>Write a procedure another researcher could follow. Then explain what a choice you made would mean for this particular study.</p>
      </header>
      <div class="plan-intro">
        <section><span class="eyebrow">01 · Read</span><h3>Mark the instructions</h3>
          <p>Underline the method, topic and any fixed design. Leave out anything the question excludes, such as sampling or ethics. The 2027 syllabus does not require an aim or hypothesis here.</p></section>
        <section><span class="eyebrow">02 · Plan</span><h3>Make it measurable</h3>
          <p>Describe what happens in order. Give units, timings, questions or scoring rules. Say what data you collect, how you keep measurements consistent (reliability) and how they capture what you want to measure (validity).</p></section>
        <section><span class="eyebrow">03 · Evaluate</span><h3>Explain the effect</h3>
          <p>Pick the feature named in part (b). Make a point, give a detail from your plan and explain the consequence. Check whether you need a comparison, a limitation or a fuller explanation of one strength.</p></section>
      </div>
      <section>
        <h2>Choose a research method</h2>
        <p class="plan-note">In the May/June 2025 papers below, the plan was worth <strong>10 marks</strong> and the follow-up <strong>4 marks</strong>. The 9–10 band required detail on every required feature, accurate use of terms and clear application to the scenario.</p>
        <div class="filters" role="group" aria-label="Research method">
          ${examples.map((e, i) => `<button type="button" aria-controls="plan-example" class="filter" data-example="${i}">${e.method}</button>`).join('')}
        </div>
        <div id="plan-example"></div>
      </section>
      <details class="plan-sources">
        <summary>How can I turn rough notes into an exam answer?</summary>
        <div>
          <h3>Use the four Ps to organise your thoughts</h3>
          <p><strong>Purpose, place, people, procedure</strong> can help you picture the study. Use the question to decide what belongs in your answer. There is no fixed sample size for every plan. If sampling is excluded, go straight to what the people in the scenario would do.</p>
          <h3>Turn a label into an instruction</h3>
          <p><strong>Rough note</strong> “Measure physical activity.”</p>
          <p><strong>Exam sentence</strong> “Each student would wear a wrist step counter during waking hours from Monday to Sunday. I would add the daily step counts to obtain one weekly total per student.”</p>
          <p>This makes the variable measurable. A reader now knows the instrument, the time period and how to calculate the score.</p>
          <h3>Develop the evaluation</h3>
          <p>“A step counter misses activities such as swimming. A student who swims daily could have a low step count despite being active, so the score may underestimate overall physical activity.”</p>
          <p>Notice how the target matters. Steps are a better measure of walking than of all physical activity. For the 2027 plan evaluation, focus on practical issues, validity or reliability. Cambridge does not expect evaluation of sampling, generalisability or ethics here.</p>
        </div>
      </details>
      ${sources()}
    </div>`;
    const buttons = view.querySelectorAll('[data-example]');
    const paper = view.querySelector('#plan-example');
    let labels = true;
    function show(index) {
      buttons.forEach((button, i) => {
        button.classList.toggle('active', i === index);
        button.setAttribute('aria-pressed', String(i === index));
      });
      paper.innerHTML = lesson(examples[index]);
      const toggle = paper.querySelector('#plan-toggle');
      function displayLabels() {
        paper.classList.toggle('plan-plain', !labels);
        toggle.textContent = labels ? 'Hide labels' : 'Show labels';
      }
      toggle.onclick = () => { labels = !labels; displayLabels(); };
      displayLabels();
    }
    buttons.forEach((button, i) => { button.onclick = () => show(i); });
    show(0);
    window.scrollTo(0, 0);
  }
  return { open, link };
})();
