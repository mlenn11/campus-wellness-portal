        // MOOD TRACKER 
        const moodDateInput = document.getElementById('mood-date');
        const slider = document.getElementById('stress-slider');
        const sliderVal = document.getElementById('stress-val');
        const submitButton = document.getElementById('submit-mood');
        const tableBody = document.getElementById('mood-history-table-body');
        const clearHistoryBtn = document.getElementById('clear-history');
        const printReportBtn = document.getElementById('print-report');
        const moodButtons = document.querySelectorAll('.mood-select-btn');


        if (moodDateInput) {
            // Set date
            moodDateInput.valueAsDate = new Date();
        }

        if (slider && sliderVal) {
            slider.addEventListener('input', () => {
                sliderVal.textContent = slider.value;
            });
        }

        let selectedMood = '';

        moodButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            moodButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            selectedMood = this.getAttribute('data-mood'); 
        });
    });


    function resetAllData() {
        if (moodDateInput){
		 moodDateInput.value = '';
        }


        if (slider) {
            slider.value = "0"; 
            sliderVal.textContent = "0";
        }
       
        const notesElement = document.getElementById('mood-notes');
        if (notesElement) notesElement.value = '';        
        selectedMood = '';
        moodButtons.forEach(b => b.classList.remove('active')); 
    }


    if (clearHistoryBtn) {
        clearHistoryBtn.addEventListener('click', function(e) {
            e.preventDefault();
            resetAllData();


 	    if (tableBody) {
            tableBody.innerHTML = `
                <tr id="no-data-row">
                    <td colspan="4" class="text-center text-muted py-4">No history recorded</td>
                </tr>`;
            }
        });
    }

    if (submitButton) {
        submitButton.addEventListener('click', function (e) {
            e.preventDefault();


            if (!moodDateInput.value) {
                alert('Please select a date first!');
                return;
            }
            if (!selectedMood) {
                alert('Please pick an emoji that matches your mood before submitting!');
                return;
            }


            const noDataRow = document.getElementById('no-data-row');
            if (noDataRow) {
                noDataRow.remove();
            }


            const notesElement = document.getElementById('mood-notes');
            const notes = notesElement ? notesElement.value.trim() : "";


            const row = document.createElement("tr");


            const tdDate = document.createElement("td");
            tdDate.textContent = moodDateInput.value;


            const tdMood = document.createElement("td");
            tdMood.textContent = selectedMood; //tulisan sahaja


            const tdStress = document.createElement("td");
            tdStress.textContent = slider.value + " / 10";


            const tdNote = document.createElement("td");
            tdNote.textContent = notes ? notes : "-";


            row.appendChild(tdDate);
            row.appendChild(tdMood);
            row.appendChild(tdStress);
            row.appendChild(tdNote);


            if (tableBody) {
                tableBody.insertBefore(row, tableBody.firstChild);
            }


            if (notesElement) notesElement.value = '';
           
            alert('Daily mood entry saved successfully!');


    const historySection = document.querySelector('.table-responsive') || document.getElementById('tracker');


            if (historySection) {
                setTimeout(function() {
                    historySection.scrollIntoView({
                        behavior: "smooth",
                        block: "center" 
                    });
                }, 150); 
            }
            });
        }


        if (printReportBtn) {
            printReportBtn.addEventListener('click', function (e) {
                e.preventDefault();
            
                const noDataRow = document.getElementById('no-data-row');
                if (noDataRow || !tableBody || tableBody.children.length === 0) {
                    alert("Your mood history list is empty. Please add some mood entries first before printing a report!");
                    return;
                }


                window.print();


                if (tableBody) {
                tableBody.innerHTML = `
                    <tr id="no-data-row">
                        <td colspan="4" class="text-center text-muted py-4">No history recorded</td>
                    </tr>`;
                }
            });
        }

    let motivationTipsData = {
        Happy: {
            0: [
                "You feel happy and fully relaxed today.",
                "Enjoy this peaceful happy moment without pressure.",
                "Keep this calm energy and appreciate your good mood.",
                "Use this happy feeling to brighten your day slowly.",
                "Stay grateful for this low-stress and positive moment."
                ],

            1: [
                "Keep enjoying this happy and calm moment today.",
                "Use your good mood to do something meaningful.",
                "Share your positive energy with someone around you.",
                "Write down one thing that made you smile today.",
                "Stay grateful and enjoy this peaceful feeling."
            ],
            2: [
                "Your mood is good, so keep your routine steady.",
                "Use this happy feeling to complete one small task.",
                "Keep smiling and protect your positive energy.",
                "Take a moment to appreciate your progress today.",
                "Let this good mood motivate you gently."
            ],
            3: [
                "You are feeling happy, but remember to stay balanced.",
                "Use your positive mood to stay focused.",
                "Keep your energy calm and steady.",
                "Celebrate small wins without rushing yourself.",
                "Enjoy the moment and keep moving forward."
            ],
            4: [
                "Your happy mood can help you handle small pressure.",
                "Take short breaks so your good mood stays stable.",
                "Stay positive while managing your tasks one by one.",
                "Keep your mind light and avoid overthinking.",
                "Use your happiness as motivation, not pressure."
            ],
            5: [
                "You are happy, but your stress is moderate, so slow down a little.",
                "Balance your positive mood with enough rest.",
                "Do not push yourself too hard even when you feel good.",
                "Use your happy energy to solve one thing at a time.",
                "Take a short pause to keep your mind clear."
            ],
            6: [
                "Your mood is positive, but your stress is rising, so take care of yourself.",
                "Pause for a moment and breathe before continuing.",
                "Keep your happy energy, but do not ignore your stress.",
                "Break your work into smaller steps.",
                "Rest for a while so your mood stays healthy."
            ],
            7: [
                "Even if you feel happy, your stress level needs attention.",
                "Take a proper break before continuing your tasks.",
                "Protect your positive mood by slowing down.",
                "Ask for help if things feel too heavy.",
                "Do one task only and leave the rest for later."
            ],
            8: [
                "Your happy mood is good, but your body may need rest.",
                "Pause everything for a short while and breathe slowly.",
                "Do not force yourself to keep going too fast.",
                "Use your positive mindset to calm yourself first.",
                "Give yourself space to relax before continuing."
            ],
            9: [
                "You may feel happy, but your stress is very high, so rest first.",
                "Step away from pressure and focus on calming down.",
                "Let someone know if you feel overwhelmed.",
                "Your wellbeing matters more than finishing quickly.",
                "Slow down and take care of your mind."
            ],
            10: [
                "Your stress is at the highest level, so stop and rest first.",
                "Even with a good mood, your body needs recovery.",
                "Find a calm place and breathe slowly.",
                "Reach out to someone if you need support.",
                "Take care of yourself before doing anything else."
            ]
        },

        Sad: {
            0: [
                "Even with no stress, it is okay to feel sad.",
                "Give yourself kindness and let your feelings exist.",
                "Take a calm moment to understand your emotions.",
                "Be gentle with yourself today.",
                "Your sadness is valid, even on a quiet day."
            ],

            1: [
                "It is okay to feel sad, even on a calm day.",
                "Be gentle with yourself and take things slowly.",
                "Write down your feelings to understand them better.",
                "Do one small comforting thing for yourself.",
                "Let yourself feel without judging your emotions."
            ],
            2: [
                "Your sadness is valid, so give yourself kindness.",
                "Take a quiet moment to breathe and reset.",
                "Listen to calming music if it helps you feel lighter.",
                "Talk to someone you trust if you need comfort.",
                "Remember that this feeling can pass slowly."
            ],
            3: [
                "Sad days still count as important days.",
                "Do not pressure yourself to be okay immediately.",
                "Complete one simple task to feel a little better.",
                "Give yourself time to heal from the inside.",
                "Rest your mind and take things step by step."
            ],
            4: [
                "Your sadness may feel heavier, so pause for yourself.",
                "Take a short break from anything stressful.",
                "Try writing one thing you are grateful for today.",
                "Reach out to a friend if you feel lonely.",
                "You do not have to carry everything alone."
            ],
            5: [
                "Your stress is moderate, so be extra kind to yourself.",
                "Break your worries into smaller parts.",
                "Drink water and take a short mental break.",
                "Let yourself rest without feeling guilty.",
                "Focus on one thing that can comfort you now."
            ],
            6: [
                "Your sadness and stress need care, not pressure.",
                "Step back and breathe slowly before continuing.",
                "Do not force yourself to handle everything at once.",
                "Ask for support if your thoughts feel heavy.",
                "Choose one gentle action that helps you feel safe."
            ],
            7: [
                "Your stress is high, so please slow down.",
                "Find a quiet space and give yourself time to calm.",
                "Talk to someone instead of keeping everything inside.",
                "Do not blame yourself for feeling this way.",
                "Focus on breathing and grounding yourself first."
            ],
            8: [
                "Your sadness may feel overwhelming, so take a real pause.",
                "Move away from pressure and rest your mind.",
                "Tell someone you trust that you are not feeling okay.",
                "Do not make yourself continue if you feel drained.",
                "Your emotions matter and deserve attention."
            ],
            9: [
                "Your stress is very high, so please seek support if needed.",
                "Sit somewhere calm and breathe slowly.",
                "You do not need to solve everything today.",
                "Let someone know if the sadness feels too heavy.",
                "Your wellbeing should come first right now."
            ],
            10: [
                "Your stress is at the highest level, so stop and care for yourself.",
                "Please reach out to someone you trust if you feel overwhelmed.",
                "Move to a safe and quiet place if possible.",
                "Do not face this moment alone if it feels too much.",
                "Your health and safety matter most right now."
            ]
        },

        Neutral: {
            0: [
                "A neutral mood with no stress is completely okay.",
                "Enjoy this calm and steady moment.",
                "Use this peaceful time to rest your mind.",
                "Stay present and appreciate the quiet feeling.",
                "A calm day does not need to be exciting to be meaningful."
            ],

            1: [
                "A neutral mood with low stress is still a good day.",
                "Use this calm state to organize your thoughts.",
                "Enjoy the peaceful moment without needing excitement.",
                "Do something simple that keeps your mind clear.",
                "Stay steady and appreciate the calm feeling."
            ],
            2: [
                "You are in a balanced state, so keep things simple.",
                "Use this mood to complete one small task.",
                "Stay relaxed and avoid unnecessary pressure.",
                "Let your calm energy guide your day.",
                "Maintain this steady mood with short breaks."
            ],
            3: [
                "Your mood is neutral and manageable, so move at your pace.",
                "Focus on one thing at a time.",
                "A steady mood can help you think clearly.",
                "Take a small break to keep your mind fresh.",
                "Stay patient with yourself today."
            ],
            4: [
                "Your stress is starting to rise, so slow down a bit.",
                "Keep your neutral mood stable with deep breathing.",
                "Do not overload yourself with too many tasks.",
                "Choose one priority and focus on that first.",
                "Stay calm and take your time."
            ],
            5: [
                "Your stress is moderate, so plan your next step carefully.",
                "Write down what needs to be done first.",
                "Take a short rest before continuing.",
                "Do not pressure yourself to feel more energetic.",
                "A neutral mood is okay; just stay balanced."
            ],
            6: [
                "Your stress is getting higher, so take a pause.",
                "Break your task into smaller actions.",
                "Focus on what you can control right now.",
                "Relax your shoulders and breathe slowly.",
                "Give yourself time to reset."
            ],
            7: [
                "Your stress is high, so do not ignore it.",
                "Step away from your work for a few minutes.",
                "Ask for help if things feel too much.",
                "Focus on calming your body first.",
                "One step at a time is enough."
            ],
            8: [
                "Your stress is very high, so slow everything down.",
                "Find a quiet moment to breathe and reset.",
                "Do not force yourself to continue without rest.",
                "Reduce one source of pressure if possible.",
                "Take care of your mind before your tasks."
            ],
            9: [
                "Your stress is extremely high, so pause properly.",
                "Avoid making big decisions while feeling pressured.",
                "Ask for support if you need it.",
                "Your mind needs rest before more work.",
                "Focus only on staying calm for now."
            ],
            10: [
                "Your stress is at the highest level, so stop and rest first.",
                "Move to a calm place and breathe slowly.",
                "Do not carry everything alone.",
                "Reach out to someone if you feel overwhelmed.",
                "Your wellbeing comes before any task."
            ]
        },

        Anxious: {
            0: [
                "Your anxiety is very low, so keep this calm feeling.",
                "Stay present and remind yourself that you are safe.",
                "Use this calm moment to build confidence.",
                "Keep your breathing slow and steady.",
                "Let your mind enjoy this peaceful space."
            ],

            1: [
                "Your anxiety is low, so keep breathing calmly.",
                "Stay present and focus on what is happening now.",
                "Use this calm moment to build confidence.",
                "Remind yourself that you are safe right now.",
                "Keep your thoughts gentle and simple."
            ],
            2: [
                "Your anxiety is manageable, so stay steady.",
                "Take a few slow breaths to keep yourself grounded.",
                "Focus on one small thing you can control.",
                "Do not let small worries grow too big.",
                "You are doing okay, so keep moving gently."
            ],
            3: [
                "Your anxious feeling is still manageable.",
                "Pause and name one thing you can see around you.",
                "Take your time before reacting to your thoughts.",
                "Remind yourself that thoughts are not always facts.",
                "Focus on the next simple step."
            ],
            4: [
                "Your anxiety is rising, so slow your breathing.",
                "Try breathing in for four seconds and out slowly.",
                "Do not fight the feeling; let it pass gently.",
                "Write down what is worrying you.",
                "Focus on what you can control right now."
            ],
            5: [
                "Your stress is moderate, so ground yourself first.",
                "Look around and name five things you can see.",
                "Take a break from overthinking for a few minutes.",
                "Do not solve everything at once.",
                "You are capable of handling this slowly."
            ],
            6: [
                "Your anxiety needs attention, so pause now.",
                "Relax your shoulders and unclench your jaw.",
                "Break your worry into smaller pieces.",
                "Ask yourself what is the next safe step.",
                "Breathe slowly before continuing."
            ],
            7: [
                "Your anxiety is high, so focus on calming your body.",
                "Move to a quieter place if possible.",
                "Talk to someone if your thoughts feel too fast.",
                "Do not force yourself to rush.",
                "Stay with one small action at a time."
            ],
            8: [
                "Your anxiety is very high, so stop and breathe.",
                "Remind yourself that this feeling will pass.",
                "Focus on your feet touching the floor.",
                "Reach out for support if you feel overwhelmed.",
                "Do not continue under pressure without a pause."
            ],
            9: [
                "Your anxiety is extremely high, so please slow down now.",
                "Find someone you trust if you need support.",
                "Avoid making decisions while your mind feels rushed.",
                "Stay in a safe and calm space if possible.",
                "Focus only on breathing for the next few minutes."
            ],
            10: [
                "Your anxiety is at the highest level, so stop and seek calm first.",
                "Please reach out to someone if you feel unable to cope.",
                "Move away from pressure and focus on safety.",
                "You do not have to go through this alone.",
                "Your wellbeing matters more than anything right now."
            ]
        },

        Excited: {
            0: [
                "Enjoy your excitement without feeling pressured.",
                "Use your happy energy in a calm and positive way.",
                "Celebrate this good feeling slowly.",
                "Let your excitement motivate you gently.",
                "Keep your energy bright but balanced."
            ],

            1: [
                "Enjoy your excitement and keep your pace steady.",
                "Use your good energy for something positive.",
                "Celebrate your excitement in a calm way.",
                "Share your joy with someone around you.",
                "Let your excitement brighten your day."
            ],
            2: [
                "Your excitement is healthy, so use it wisely.",
                "Start one meaningful task while your energy is good.",
                "Keep your excitement balanced with calm breathing.",
                "Enjoy the moment without rushing too much.",
                "Use your energy to motivate yourself gently."
            ],
            3: [
                "Your excitement can help you stay focused.",
                "Choose one goal and move toward it.",
                "Keep your energy organized and steady.",
                "Do not let excitement turn into pressure.",
                "Enjoy your motivation and stay balanced."
            ],
            4: [
                "Your excitement is strong, so manage it calmly.",
                "Take a short pause before starting too many things.",
                "Focus your energy on one task first.",
                "Stay grounded while enjoying your excitement.",
                "Use your enthusiasm in a balanced way."
            ],
            5: [
                "Your stress is moderate, so balance excitement with rest.",
                "Do not overload yourself just because you feel energetic.",
                "Use your excitement to complete one thing well.",
                "Take a break so your mind stays clear.",
                "Stay excited, but remember to slow down."
            ],
            6: [
                "Your energy is high, but your stress is rising.",
                "Pause for a moment before doing more tasks.",
                "Channel your excitement into one clear action.",
                "Do not let your energy become overwhelming.",
                "Rest shortly so you can continue better."
            ],
            7: [
                "Your excitement may be turning into pressure, so slow down.",
                "Focus on calming your body first.",
                "Avoid doing too many things at once.",
                "Take a proper break to manage your energy.",
                "Choose only one important task now."
            ],
            8: [
                "Your stress is very high, so balance your excitement carefully.",
                "Stop for a while and breathe slowly.",
                "Do not push yourself too hard.",
                "Let your body rest before continuing.",
                "Keep your excitement gentle, not rushed."
            ],
            9: [
                "Your excitement and stress are both very high, so pause now.",
                "Step back and let your mind slow down.",
                "Avoid making quick decisions while overwhelmed.",
                "Talk to someone if your energy feels too intense.",
                "Rest first before continuing."
            ],
            10: [
                "Your stress is at the highest level, so stop and calm down first.",
                "Even positive excitement can become too much sometimes.",
                "Move to a quiet space and breathe slowly.",
                "Ask for support if you feel overwhelmed.",
                "Take care of yourself before doing more."
            ]
        },

        Stress: {
            0: [
                "You are feeling no stress right now, so enjoy the calm.",
                "Keep this peaceful routine and protect your energy.",
                "Use this low-stress moment to recharge yourself.",
                "Stay relaxed and continue at your own pace.",
                "This is a good time to appreciate your calm mind."
            ],
            
            1: [
                "Your stress is low, so keep your routine steady.",
                "Maintain this calm feeling with simple habits.",
                "Use this moment to prepare your day slowly.",
                "Keep breathing calmly and stay organized.",
                "Enjoy this low-stress moment."
            ],
            2: [
                "Your stress is still low, so keep things manageable.",
                "Take small breaks to maintain your calm.",
                "Avoid adding unnecessary pressure to your day.",
                "Focus on one simple task at a time.",
                "You are handling things well."
            ],
            3: [
                "Your stress is manageable, so stay calm.",
                "Take a short pause before moving to the next task.",
                "Break your work into smaller steps.",
                "Keep your mind focused on what matters now.",
                "You are still in control."
            ],
            4: [
                "Your stress is increasing, so slow down a little.",
                "Breathe deeply before continuing your work.",
                "Choose one priority and focus on it.",
                "Take a few minutes to reset your mind.",
                "Do not pressure yourself too much."
            ],
            5: [
                "Your stress is moderate, so take a proper short break.",
                "Write down what is making you stressed.",
                "Handle one task before moving to another.",
                "Drink water and relax your body.",
                "You are doing your best, and that is enough."
            ],
            6: [
                "Your stress is rising, so pause and breathe.",
                "Do not ignore your body’s signal to rest.",
                "Break your task into smaller parts.",
                "Ask for help if you need it.",
                "Step back and continue slowly."
            ],
            7: [
                "Your stress is high, so stop for a few minutes.",
                "Focus on calming your breathing first.",
                "Do not try to solve everything immediately.",
                "Take one small step after you feel calmer.",
                "Your mind needs rest, not more pressure."
            ],
            8: [
                "Your stress is very high, so take a serious pause.",
                "Move away from the stressful situation if possible.",
                "Talk to someone you trust.",
                "Do not continue without giving yourself rest.",
                "Your wellbeing is more important than the task."
            ],
            9: [
                "Your stress is extremely high, so seek support if needed.",
                "Sit somewhere quiet and breathe slowly.",
                "Avoid forcing yourself to continue right now.",
                "Focus only on calming down first.",
                "You deserve help and rest."
            ],
            10: [
                "Your stress is at the highest level, so stop and care for yourself.",
                "Please reach out to someone if you feel overwhelmed.",
                "Move to a calm and safe place.",
                "Do not handle this alone if it feels too much.",
                "Your health matters more than anything else."
            ]
        }
    };

    let lastMotivationTip = {};

    let motivationBox = document.getElementById("motivation-box");
    let motivationGif = document.getElementById("motivation-gif");
    let motivationTitle = document.getElementById("motivation-title");
    let motivationTips = document.getElementById("motivation-tips");

    function getMotivationTip(mood, level) {
        let tips = motivationTipsData[mood][level];
        let key = mood + level;
        let randomNumber = Math.floor(Math.random() * tips.length);

        if (lastMotivationTip[key] !== undefined) {
            while (randomNumber == lastMotivationTip[key]) {
                randomNumber = Math.floor(Math.random() * tips.length);
            }
        }

        lastMotivationTip[key] = randomNumber;
        return tips[randomNumber];
    }

    if (submitButton && motivationBox) {
        submitButton.addEventListener("click", function() {
            if (!moodDateInput.value) {
                return;
            }

            if (!selectedMood) {
                return;
            }

            let stressLevel = slider.value;
            let selectedTip = getMotivationTip(selectedMood, stressLevel);

            motivationGif.src = "gif/" + selectedMood.toLowerCase() + ".gif";

            if (selectedMood == "Happy") {
                motivationTitle.textContent = "😊 You are feeling happy!";
            } else if (selectedMood == "Sad") {
                motivationTitle.textContent = "😭 It is okay to feel sad";
            } else if (selectedMood == "Neutral") {
                motivationTitle.textContent = "😐 A neutral day is still okay";
            } else if (selectedMood == "Anxious") {
                motivationTitle.textContent = "😰 You are feeling anxious";
            } else if (selectedMood == "Excited") {
                motivationTitle.textContent = "🤩 You are feeling excited!";
            } else if (selectedMood == "Stress") {
                motivationTitle.textContent = "😵 You are feeling stressed";
            }
            
            motivationTips.innerHTML = "";

            let li = document.createElement("li");
            li.className = "list-group-item";
            li.textContent = selectedTip;
            motivationTips.appendChild(li);

            motivationBox.classList.remove("d-none");

            setTimeout(function() {
                motivationBox.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }, 600);
        });
    }

    if (clearHistoryBtn && motivationBox) {
        clearHistoryBtn.addEventListener("click", function() {
            motivationBox.classList.add("d-none");
        });
    }

    window.addEventListener("beforeprint", function() {
        let motivationBox = document.getElementById("motivation-box");

        if (motivationBox) {
            motivationBox.style.display = "none";
        }
    });

    window.addEventListener("afterprint", function() {
        let motivationBox = document.getElementById("motivation-box");

        if (motivationBox && !motivationBox.classList.contains("d-none")) {
            motivationBox.style.display = "";
        }
    });

    // Motivational Quotes scripts
    const quotesByMood = {
    Happy: [
        "Happiness is a choice.",
        "Smile, and the world smiles with you.",
        "Joy comes from within.",
        "Celebrate every little victory.",
        "A cheerful heart radiates positivity.",
        "Positive thoughts bring positive outcomes.",
        "Happiness grows when shared.",
        "Choose gratitude every day.",
        "Embrace the good in every moment.",
        "Your energy introduces you before you speak."
    ],

    Sad: [
        "This too shall pass.",
        "It's okay to feel sad sometimes.",
        "Rainy days make flowers grow.",
        "Tears are words the heart cannot express.",
        "Sadness teaches resilience.",
        "Even in sorrow, there is hope.",
        "Let your heart feel, then heal.",
        "Dark clouds always give way to sunshine.",
        "Turn your wounds into wisdom.",
        "Doubt kills more dreams than failure ever will."
    ],

    Neutral: [
        "Progress, not perfection, is what counts.",
        "Focus on the step in front of you, not the whole staircase.",
        "Every day is a new opportunity.",
        "Balance is the key to life.",
        "Stay calm and centered.",
        "Small consistent steps lead to progress.",
        "Find beauty in simplicity.",
        "Take moments to breathe.",
        "Neutrality allows perspective.",
        "Observe and learn from every experience."
    ],

    Anxious: [
        "Take a deep breath, you are stronger than your anxiety.",
        "If it doesn’t challenge you, it won’t change you.",
        "One step at a time is enough.",
        "Trust yourself in every moment.",
        "Calm minds make better decisions.",
        "Focus on what you can control.",
        "You are capable of handling challenges.",
        "Let go of what you cannot change.",
        "Breathe, believe, and keep moving.",
        "Your life does not get better by chance, it gets better by change."
    ],

    Excited: [
        "Channel your excitement into positive action.",
        "Your energy can inspire others.",
        "Keep the momentum going!",
        "Positive energy attracts opportunity.",
        "Let your enthusiasm guide you.",
        "Excitement is the spark of creativity.",
        "Harness your energy for achievement.",
        "Celebrate your passions.",
        "Your joy is contagious.",
        "Stay curious and adventurous."
    ],

    Stress: [
        "Stress is temporary, your strength is permanent.",
        "Small breaks help manage stress.",
        "Prioritize what matters most.",
        "Do something today that your future self will thank you for.",
        "Focus on solutions, not problems.",
        "You are stronger than any stress.",
        "Step back and gain perspective.",
        "Relaxation is productive too.",
        "One task at a time is enough.",
        "Wake up with determination. Go to bed with satisfaction."
    ]
    };

    const quoteBox = document.getElementById("quoteBox");
    const moodLabel = document.getElementById("moodLabel");
    const newQuote = document.getElementById("newQuote");
    const quoteMoodButtons = document.querySelectorAll(".quote-mood-btn");

    let selectedQuoteMood = null;

    function showQuote() {

    if (!selectedQuoteMood) {
        quoteBox.textContent = "Please select a mood to get your quotes";
        moodLabel.textContent = "—";
        return;
    }

    const moodQuotes = quotesByMood[selectedQuoteMood];
    const randomIndex = Math.floor(Math.random() * moodQuotes.length);

    quoteBox.textContent = moodQuotes[randomIndex];

    if (selectedQuoteMood === "Happy") {
        moodLabel.textContent = "😊 Happy";
    } else if (selectedQuoteMood === "Sad") {
        moodLabel.textContent = "😭 Sad";
    } else if (selectedQuoteMood === "Neutral") {
        moodLabel.textContent = "😐 Neutral";
    } else if (selectedQuoteMood === "Anxious") {
        moodLabel.textContent = "😰 Anxious";
    } else if (selectedQuoteMood === "Excited") {
        moodLabel.textContent = "🤩 Excited";
    } else if (selectedQuoteMood === "Stress") {
        moodLabel.textContent = "😵 Stress";
    }
    }

    if (quoteBox && moodLabel && newQuote) {
    quoteMoodButtons.forEach(function(button) {
        button.addEventListener("click", function() {
        selectedQuoteMood = this.getAttribute("data-mood");

        quoteMoodButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });
        this.classList.add("active");
        showQuote();
        });
    });

    newQuote.addEventListener("click", function() {
        showQuote();
    });

    showQuote();
    }

    //exercise java
    const exercises = [
        {
            id: 1,
            name: "Ocean Breathing",
            category: "breath",
            desc: "Deep breathing like ocean waves to calm your mind.",
            guide: "Sit comfortably. Inhale slowly for 4 seconds. Hold for 2 seconds. Exhale for 6 seconds. Repeat 5 times."
        },
        {
            id: 2,
            name: "Body Scan Meditation",
            category: "mindfulness",
            desc: "Gently scan your body from head to toes to release tension.",
            guide: "Close your eyes. Focus on your feet, then move up to legs, belly, chest, arms, neck, and head. Relax each part."
        },
        {
            id: 3,
            name: "5-4-3-2-1 Grounding",
            category: "grounding",
            desc: "Use your five senses in your mind to feel present and safe.",
            guide: "Look around: Name 5 things you see. Name 4 things you feel. Name 3 things you hear. Name 2 things you smell. Name 1 thing you taste."
        },
        {
            id: 4,
            name: "Shoulder Roll Release",
            category: "gentle",
            desc: "Release tension from shoulders and neck with gentle rolls.",
            guide: "Sit or stand. Inhale and lift shoulders up to your ears. Exhale and roll them back and down. Repeat 6 times."
        }
    ];

    let currentFilter = "all";
    function showExercises() {
        let filtered = [];
        
        if (currentFilter === "all") {
            filtered = exercises;
        } else if (currentFilter == "breath") {
            filtered = exercises.filter(e => e.category == "breath");
        } else if (currentFilter == "mindfulness") {
            filtered = exercises.filter(e => e.category == "mindfulness");
        } else if (currentFilter == "grounding") {
            filtered = exercises.filter(e => e.category == "grounding");
        } else if (currentFilter == "gentle") {
            filtered = exercises.filter(e => e.category == "gentle");
        } else {
            filtered = exercises;
        }
        
        let html = "";
        for (let i = 0; i < filtered.length; i++) {
            let ex = filtered[i];
            
            html += `<div class="col-md-6 col-xl-6">
                <div class="card exercise-card h-100 shadow-sm border-0 rounded-4" data-id="${ex.id}">
                    <div class="card-body">
                        <h5 class="card-title fs-4 fw-bold text-primary-custom">${ex.name}</h5>
                        <p class="card-text text-secondary">${ex.desc}</p>
                        <div class="mt-3">
                            <button class="practice-button w-100 rounded-pill" data-id="${ex.id}">Practice Now</button>
                        </div>
                    </div>
                </div>
            </div>`;
        }
        
        if (filtered.length == 0) {
            html = `<div class="col-12 text-center p-5" style="background-color: #e1fbe7; border-radius: 20px;">
                        <p class="mb-0">No exercises in this category. Try another filter!</p>
                    </div>`;
        }
        
        document.getElementById("exerciseGrid").innerHTML = html;
        let btns = document.querySelectorAll(".practice-button");
        for (let i = 0; i < btns.length; i++) {
            btns[i].addEventListener("click", function(e) {
                e.stopPropagation(); // Stop bubbling to card
                let id = parseInt(this.getAttribute("data-id"));
                practiceExercise(id);
            });
        }
        
        let cards = document.querySelectorAll(".exercise-card");
        for (let i = 0; i < cards.length; i++) {
            cards[i].addEventListener("click", function() {
                let id = parseInt(this.getAttribute("data-id"));
                practiceExercise(id);
            });
        }
    }

    function practiceExercise(id) {
        for (let i = 0; i < exercises.length; i++) {
            if (exercises[i].id == id) {
                let ex = exercises[i];
                alert("EXERCISE: " + ex.name +
                    "\n\nINSTRUCTIONS:\n" + ex.guide +
                    "\n\nTake your time and breathe gently.");
                break;
            }
        }
    }

    function setupFilterButtons() {
        let filterBtns = document.querySelectorAll(".filter-btn");
        
        for (let i = 0; i < filterBtns.length; i++) {
            filterBtns[i].addEventListener("click", function() {
                // Get the filter value
                let filter = this.getAttribute("data-filter");
                
                // Remove active class from all filter buttons
                for (let j = 0; j < filterBtns.length; j++) {
                    filterBtns[j].classList.remove("active-btn");
                    filterBtns[j].classList.remove("btn-primary");
                    filterBtns[j].classList.add("btn-outline-secondary");
                }
                this.classList.add("active-btn");
                this.classList.remove("btn-outline-secondary");
                this.classList.add("btn-primary");
           
                currentFilter = filter;
                showExercises();
            });
        }
    }

    window.onload = function() {
        showExercises();
        setupFilterButtons();
    };

    //Theme
    const themeBtn = document.querySelector('.theme');
    const themes = ['', 'blue-theme', 'orange-theme', 'dark-theme']; // '' = default
    let currentThemeIndex = 0;

    function applyTheme(index) {
    // Remove all theme classes
    document.documentElement.classList.remove('blue-theme', 'orange-theme', 'dark-theme');
    
    // Add new theme (if not default)
    if (themes[index]) {
        document.documentElement.classList.add(themes[index]);
    }
    
    localStorage.setItem('selectedTheme', index);
    }

    function cycleTheme() {
    currentThemeIndex = (currentThemeIndex + 1) % themes.length;
    applyTheme(currentThemeIndex);
    }

    // Load saved theme on page load
    function loadSavedTheme() {
    const savedIndex = localStorage.getItem('selectedTheme');
    if (savedIndex !== null) {
        currentThemeIndex = parseInt(savedIndex);
        applyTheme(currentThemeIndex);
    }
    }

    // Initialize theme system
    if (themeBtn) {
    themeBtn.addEventListener('click', cycleTheme);
    loadSavedTheme();
    }