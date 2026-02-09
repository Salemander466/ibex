# Lab 1: ibex and ibexfarm

You will learn to work with Ibex and Ibex farm in this lab meeting.

To get you started, I prepared skeleton files for you and specified a few tasks,
which, if you go through them, should help you understand how to use Ibex for
your own experiments. This is not a graded assignment! Feel free to come up with
other tasks and to try different features of Ibex. 

1. Download this directory (folder).
2. Go to https://farm.pcibex.net/ and create an account.
3. Note: if you get stuck any time in this tutorial you should ask us. Or you should check the documentation
   (https://github.com/addrummond/ibex/blob/master/docs/manual.md) and the
   google group (https://groups.google.com/group/ibexexperiments) and PCIBex tutorial (https://doc.pcibex.net/).
4. Create a new project in Ibex farm and upload the following files *from the folder Preference task*:
   - example\_intro.html into Resources (delete the default html file in the folder).
   - exp.js into Scripts (delete the main.js in the folder).
5. Go through the experiment once; when you are done inspect results in
   *results*; these should be self-explanatory. After answering each of the
   following questions, you should always run the experiment and check the
   results to see that your modifications worked 
6. Add extra items to the experiment.
7. Add extra fillers to the experiment.
8. Modify the html form, add a new cell to collect information.
9. Add a condition to the experiment (e.g., next to passive and active, add, for example, a negated sentence).
10. Save the results (you can choose the format, I think the best for us is
    .csv) R working directory. Then, run the script data\_munging.R in the same
    folder where you stored the results. You should be able to load your results
    into R. The R script specifies a few tasks. Carry them out.

11. Create a second experiment and upload the following files *from the folder Acceptability*:
   - example\_intro.html into Resources and acceptability.js into Scripts (delete the original js file)
12. Go through the experiment once and inspect the results. The experiment should work but it might look ugly (too broad). If you want to improve its look, upload the folders in modules into the folder Modules.
13. If you want to further modify the look, you can modify css folder in modules.
14. Suppose you wanted to test that passives are less acceptable than actives. Design an experiment testing this hypothesis:
    - create 2 items;
    - create 1 control and 2 fillers;
15. Run the experiment and adapt data\_munging.R script that you used before. Using the script, load your acceptability data into R and calculate median Answer per condition.

16. There is another example of an experiment - self-paced reading. There are no tasks for this part, but feel free to check the experiment out: load js into Scripts, html files into Resources, and folders in modules into Modules. After that you can run the experiment and inspect the results (you could further modify data\_munging.R to inspect those results).
17. Other examples of experiments can be found on Ibex website and in its tutorial.
