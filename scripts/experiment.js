// customize the experiment by specifying a view order and a trial structure
exp.customize = function() {
    // record current date and time in global_data
    this.global_data.startDate = Date();
    this.global_data.startTime = Date.now();
    
    // Select 20 random texts from the 768 available
    const selected_texts = _.shuffle(text_descriptions).slice(0, 20);
    
    this.trial_info.main_trials = selected_texts;
    
    // Randomize gender options once per participant (same order for all trials)
    this.trial_info.gender_options = _.shuffle([
        {text: "Man", value: "man"},
        {text: "Woman", value: "woman"},
        {text: "Non-binary person", value: "nonbinary"}
    ]);
    
    console.log("Selected texts for trials:");
    console.log(selected_texts);
    
    // Build view sequence with MC question followed by two highlighting tasks for each trial
    this.views_seq = [intro, instructions];
    
    for (let i = 0; i < 20; i++) {
        this.views_seq.push(mcQuestion);
        this.views_seq.push(highlightReasoning);
        this.views_seq.push(highlightConfusion);
    }
    
    this.views_seq.push(postTest);
    this.views_seq.push(thanks);

    // adds progress bars to the views listed
    this.progress_bar_in = ["mcQuestion", "highlightReasoning", "highlightConfusion"];
    // styles: chunks, separate or default
    this.progress_bar_style = "default";
    // the width of the progress bar or a single chunk
    this.progress_bar_width = 100;
};
