#We create readable column names
y <- paste("V", 1:11, sep="")
y

data1 <- read.csv("results.csv", sep=",", header=FALSE, fill=TRUE, col.names=y, colClasses="character", blank.lines.skip=TRUE, comment.char="#", strip.white=TRUE)

# for the file with a .txt extension, or for the old ibex farm use this
## data1 <- read.csv("results.csv", sep=",", header=FALSE, col.names=y,
##                   colClasses="character", comment.char="#", strip.white=TRUE)

str(data1)

# Names of columns: In intro
# 1. Results reception time.
# 2. MD5 hash of participant's IP address.
# 3. Controller name.
# 4. Order number of item.
# 5. Inner element number.
# 6. Label.
# 7. Latin Square Group.
# 8. Field name.
# 9. Field value.

# Names of columns: In experiment

# 1. Results reception time.
# 2. MD5 hash of participant's IP address.
# 3. Controller name.
# 4. Order number of item.
# 5. Inner element number.
# 6. Label.
# 7. Latin Square Group.
# 8. Question (NULL if none)..
# 9. Answer.
# 10. Whether or not answer was correct (NULL if N/A).
# 11. Time taken to answer..

# Let's rename the columns

colnames(data1) <- c("ReceptionTime", "SubjectID", "ControllerType", "Order", "InnerElement", "Label", "Group", "Question", "Answer", "Correct", "Time")

# Some columns have an uninteresting information (here: ControllerType, InnerElement, Group); let's remove those

library(dplyr)

data1 <- data1 %>% select(c("ReceptionTime", "SubjectID", "Order", "Label", "Question", "Answer", "Correct", "Time"))

str(data1)

data1

# Remove participants that have 1 or more incorrect responses
# Calculate mean reaction time for all exp items
# Calculate mean reaction time for all controls
# Summarise for the exp. items:
# - how often the passive version was chosen in the condition pass
# Hint: use the function grepl to solve these questions
