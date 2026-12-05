export const appliedStarters = {
  "as-sampling-and-data": [
    [
      "Choosing a sampling method",
      "A researcher asks the first 20 students leaving the library. Identify the sampling method and suggest one source of bias.",
      "This is opportunity sampling. Students who use the library may differ from students who do not.",
    ],
    [
      "Simple random sampling",
      "A school has 150 students. Describe how to choose a simple random sample of 12 students.",
      "Number the students from 1 to 150 and use a random number generator to select 12 distinct numbers.",
    ],
    [
      "Systematic sampling",
      "Select a systematic sample of 20 names from a list of 240. If the first selected name is number 7, find the next two numbers.",
      "The sampling interval is $240/20=12$. Add 12 each time to obtain 19 and 31.",
    ],
    [
      "Stratified sampling",
      "A group of 84 students is part of a school population of 240. How many from that group belong in a proportional sample of 40?",
      "Take the same proportion from the group: $40(84/240)=14$.",
    ],
    [
      "Quota sampling",
      "An interviewer must collect 10 responses from each of three age groups and chooses whom to approach. Identify the sampling method.",
      "This is quota sampling. Each age group has a fixed target, and participants are chosen without random selection.",
    ],
    [
      "Mean and standard deviation",
      "Find the mean and population standard deviation of 2, 4 and 6.",
      "The mean is $4$. The variance is $(4+16+36)/3-4^2=8/3$, so the standard deviation is $\\sqrt{8/3}$.",
    ],
    [
      "Frequency density",
      "A histogram class from 14 to 20 has frequency 18. Find the height of its bar.",
      "Divide frequency by class width: $18/(20-14)=3$.",
    ],
    [
      "Quartiles and outliers",
      "A dataset has $Q_1=12$ and $Q_3=20$. Is 33 an outlier under the $1.5\\text{IQR}$ rule?",
      "The IQR is $8$. The upper fence is $20+1.5(8)=32$. Since $33>32$, it is an outlier.",
    ],
    [
      "Cleaning data",
      "A rainfall record distinguishes a trace from a missing observation. Explain how to treat the two entries before comparing stations.",
      "Use a documented rule for trace values. Keep missing observations marked as missing, since there was no measurement to interpret.",
    ],
  ],
  "as-probability": [
    [
      "Complements",
      "A spinner lands on blue with probability $0.28$. Find the probability it does not land on blue.",
      "The two outcomes exhaust the sample space, so $1-0.28=0.72$.",
    ],
    [
      "The addition rule",
      "Suppose $P(A)=0.60$, $P(B)=0.35$ and $P(A\\cap B)=0.20$. Find $P(A\\cup B)$.",
      "Add the individual probabilities and subtract the overlap: $0.60+0.35-0.20=0.75$.",
    ],
    [
      "Mutually exclusive events",
      "On one roll of a fair die, find the probability of getting either a 1 or a 6. Explain why you can add.",
      "The outcomes cannot occur together, so the probability is $1/6+1/6=1/3$.",
    ],
    [
      "Independent events",
      "Two independent sensors fail with probabilities $0.3$ and $0.4$. Find the probability both fail.",
      "Multiply the probabilities for independent events: $0.3(0.4)=0.12$.",
    ],
    [
      "Venn diagrams",
      "Out of 30 students, 16 take drama, 11 take music and 5 take both. How many take neither?",
      "There are $16+11-5=22$ in the union. The remaining $30-22=8$ take neither.",
    ],
    [
      "Discrete distributions",
      "A variable takes the values 0, 1 and 2 with probabilities $0.25$, $p$ and $0.45$. Find $p$.",
      "The probabilities sum to 1, so $p=1-0.25-0.45=0.30$.",
    ],
  ],
  "as-distributions-and-hypothesis": [
    [
      "Choosing a binomial model",
      "A fair die is rolled ten times. Give a distribution for the number of sixes and state why it fits.",
      "Use $X\\sim B(10,1/6)$. There are ten independent trials with the same probability of success.",
    ],
    [
      "An exact binomial probability",
      "If $X\\sim B(4,0.5)$, find $P(X=2)$.",
      "Choose the two successes: $\\binom{4}{2}(0.5)^2(0.5)^2=6/16=3/8$.",
    ],
    [
      "Cumulative probability and complements",
      "If $X\\sim B(5,0.2)$, find $P(X\\ge 1)$.",
      "Subtract the probability of zero successes: $1-0.8^5=0.67232$.",
    ],
    [
      "Stating hypotheses",
      "A coin is thought to land heads more often than a fair coin. Write the hypotheses in terms of the probability $p$ of heads.",
      "$H_0:p=0.5$ and $H_1:p>0.5$. This is an upper-tailed test.",
    ],
    [
      "One-tailed p-values",
      "A coin lands heads five times out of five. Test whether it favours heads at the 5% level.",
      "Under $H_0:p=0.5$, $P(X\\ge 5)=0.5^5=0.03125$. Reject $H_0$. The result provides evidence that the coin favours heads.",
    ],
    [
      "Two-tailed p-values",
      "A coin lands heads six times out of six. Test whether it is biased at the 5% level.",
      "The two outcomes at least as extreme are zero and six heads. Under $H_0$, the probability is $2(0.5^6)=0.03125$. Reject $H_0$.",
    ],
    [
      "Critical regions",
      "For an upper-tailed test with $X\\sim B(5,0.5)$ under $H_0$, find the critical region at the 5% level.",
      "$P(X\\ge 5)=1/32<0.05$ and $P(X\\ge 4)=6/32>0.05$. The critical region is $X=5$.",
    ],
  ],
  "a2-conditional-probability": [
    [
      "Conditional probability",
      "Suppose $P(B)=0.30$ and $P(A\\cap B)=0.18$. Find $P(A\\mid B)$.",
      "Restrict the sample space to $B$: $P(A\\mid B)=0.18/0.30=0.60$.",
    ],
    [
      "The multiplication rule",
      "Suppose $P(B)=0.50$ and $P(A\\mid B)=0.20$. Find $P(A\\cap B)$.",
      "Multiply along the branch: $P(B)P(A\\mid B)=0.50(0.20)=0.10$.",
    ],
    [
      "Total probability on a tree",
      "Workshop A makes 40% of a factory's products, of which 30% require testing. Workshop B makes the rest, of which 10% require testing. Find the probability a product requires testing.",
      "Add the two testing branches: $0.4(0.3)+0.6(0.1)=0.18$.",
    ],
    [
      "Reverse conditional probability",
      "Workshop A makes 40% of products and tests 30% of its output. Workshop B makes 60% and tests 10%. Given a tested product, find the probability it came from A.",
      "The A-and-tested branch has probability $0.12$ and the total tested probability is $0.18$. Divide to obtain $0.12/0.18=2/3$.",
    ],
    [
      "Checking independence",
      "Suppose $P(A)=0.3$, $P(B)=0.5$ and $P(A\\cap B)=0.15$. Are $A$ and $B$ independent?",
      "Yes. $P(A\\mid B)=0.15/0.5=0.3$, which equals $P(A)$.",
    ],
    [
      "Set notation and complements",
      "Suppose $P(A)=0.45$, $P(B)=0.35$ and $P(A\\cap B)=0.10$. Find $P(A'\\cap B')$.",
      "This is the complement of $A\\cup B$, so $1-(0.45+0.35-0.10)=0.30$.",
    ],
  ],
  "a2-normal-and-correlation": [
    [
      "Standardising",
      "If $X\\sim N(50,16)$, find the standardised value corresponding to $X=56$.",
      "The standard deviation is $\\sqrt{16}=4$. Subtract the mean and divide: $(56-50)/4=1.5$.",
    ],
    [
      "Finding an upper-tail probability",
      "If $X\\sim N(10,4)$, find $P(X>12)$. Use $P(Z\\leq 1)=0.8413$ for the standard normal distribution.",
      "Standardise 12 to $(12-10)/2=1$. Take the upper tail: $1-0.8413=0.1587$.",
    ],
    [
      "Finding a percentile",
      "A measurement is normally distributed with mean 50 and standard deviation 8. Find its 90th percentile using $z_{0.90}=1.282$.",
      "Reverse the standardisation: $50+8(1.282)=60.256$, or about $60.3$.",
    ],
    [
      "Continuity correction",
      "Use a normal approximation to express $P(X\\ge 55)$ for $X\\sim B(100,0.5)$ as a standard normal probability.",
      "Approximate by $Y\\sim N(50,25)$ and use the boundary $54.5$. Then $P(Y>54.5)=P(Z>0.9)$.",
    ],
    [
      "Distribution of a sample mean",
      "A normal population has mean 50 and standard deviation 10. State the distribution of the mean of 25 independent observations.",
      "The mean is 50 and the standard error is $10/\\sqrt{25}=2$, so $\\bar X\\sim N(50,4)$.",
    ],
    [
      "Testing a population mean",
      "A normal population has known standard deviation 12. A sample of 36 independent observations has mean 104. Test for a mean above 100 at 5%. Use the upper-tail critical value 1.645.",
      "Test $H_0:\\mu=100$ against $H_1:\\mu>100$. The standard error is $12/6=2$, so $z=(104-100)/2=2$. Reject $H_0$ since $2>1.645$.",
    ],
    [
      "Testing a correlation",
      "A sample gives Pearson's correlation coefficient $r=0.68$. The 5% upper-tail critical value is $0.632$. Test for positive population correlation.",
      "Use $H_0:\\rho=0$ and $H_1:\\rho>0$. Since $0.68>0.632$, reject $H_0$. There is evidence of positive correlation.",
    ],
  ],
  "as-kinematics": [
    [
      "Finding velocity with constant acceleration",
      "A cyclist starts at $3\\,\\mathrm{m\\,s^{-1}}$ and accelerates uniformly at $2\\,\\mathrm{m\\,s^{-2}}$ for 4 seconds. Find the final speed.",
      "Use $v=u+at=3+2(4)=11\\,\\mathrm{m\\,s^{-1}}$.",
    ],
    [
      "Finding displacement with time",
      "A cart starts from rest and accelerates at $3\\,\\mathrm{m\\,s^{-2}}$ for 4 seconds. Find its displacement.",
      "Use $s=ut+\\tfrac12at^2=0+\\tfrac12(3)(4^2)=24\\,\\mathrm{m}$.",
    ],
    [
      "Solving without time",
      "A car moving at $12\\,\\mathrm{m\\,s^{-1}}$ brakes at a constant $3\\,\\mathrm{m\\,s^{-2}}$. Find its stopping distance.",
      "Use $v^2=u^2+2as$. Thus $0=144-6s$, giving $s=24\\,\\mathrm{m}$.",
    ],
    [
      "Average velocity and velocity-time graphs",
      "A trolley's velocity rises uniformly from 3 to $9\\,\\mathrm{m\\,s^{-1}}$ over 4 seconds. Find the displacement from the area under its velocity-time graph.",
      "The area is a trapezium: $\\tfrac12(3+9)(4)=24\\,\\mathrm{m}$.",
    ],
    [
      "Vertical motion under gravity",
      "A ball is thrown vertically upward at $19.6\\,\\mathrm{m\\,s^{-1}}$. With $g=9.8\\,\\mathrm{m\\,s^{-2}}$, find the time to maximum height.",
      "With up positive, $0=19.6-9.8t$. The ball reaches maximum height after 2 seconds.",
    ],
    [
      "Differentiating displacement and velocity",
      "A particle has displacement $s=t^3+2t$ metres for time $t$ in seconds. Find its velocity and acceleration when $t=2$.",
      "Differentiate to get $v=3t^2+2$ and $a=6t$. At $t=2$, $v=14\\,\\mathrm{m\\,s^{-1}}$ and $a=12\\,\\mathrm{m\\,s^{-2}}$.",
    ],
    [
      "Integrating velocity",
      "A particle has velocity $v=1+3t^2$ metres per second. Find its displacement between $t=0$ and $t=2$.",
      "Integrate over the interval: $[t+t^3]_0^2=10\\,\\mathrm{m}$.",
    ],
  ],
  "as-forces-and-newtons-laws": [
    [
      "Newton's second law",
      "A $4\\,\\mathrm{kg}$ crate is pushed horizontally by $18\\,\\mathrm{N}$ against a resistance of $6\\,\\mathrm{N}$. Find its acceleration.",
      "The resultant force is $18-6=12\\,\\mathrm{N}$ in the direction of the push. Divide by mass to get $3\\,\\mathrm{m\\,s^{-2}}$.",
    ],
    [
      "Resolving a force",
      "A $10\\,\\mathrm{N}$ force acts at $60^\\circ$ above the horizontal. Find its horizontal and vertical components.",
      "Use $10\\cos60^\\circ=5\\,\\mathrm{N}$ horizontally and $10\\sin60^\\circ=5\\sqrt3\\,\\mathrm{N}$ upward.",
    ],
    [
      "Equilibrium in two directions",
      "A particle has a $6\\,\\mathrm{N}$ force to the right and an $8\\,\\mathrm{N}$ force upward. Find the components and magnitude of a third force putting it in equilibrium.",
      "The third force acts $6\\,\\mathrm{N}$ left and $8\\,\\mathrm{N}$ down. Its magnitude is $\\sqrt{6^2+8^2}=10\\,\\mathrm{N}$.",
    ],
    [
      "Newton's third law",
      "A hand pushes a wall horizontally with force $30\\,\\mathrm{N}$. Identify the third-law partner of that force.",
      "The wall pushes the hand with a horizontal $30\\,\\mathrm{N}$ force in the opposite direction.",
    ],
    [
      "Connected particles on a smooth surface",
      "A $2\\,\\mathrm{kg}$ cart is tied to a $3\\,\\mathrm{kg}$ cart by a light inextensible string on smooth ground. The heavier cart is pulled forward by $20\\,\\mathrm{N}$. Find the tension.",
      "The system accelerates at $20/(2+3)=4\\,\\mathrm{m\\,s^{-2}}$. Tension accelerates the lighter cart, so $T=2(4)=8\\,\\mathrm{N}$.",
    ],
    [
      "Connected particles over a pulley",
      "Masses of 3 kg and 2 kg hang from a light inextensible string over a smooth pulley. With $g=9.8\\,\\mathrm{m\\,s^{-2}}$, find the common acceleration magnitude and tension.",
      "The driving force is $(3-2)g$, so $a=9.8/5=1.96\\,\\mathrm{m\\,s^{-2}}$. For the rising mass, $T-2g=2a$, giving $T=23.52\\,\\mathrm{N}$.",
    ],
  ],
  "a2-moments-and-friction": [
    [
      "Perpendicular distance and moments",
      "A downward $12\\,\\mathrm{N}$ force acts $0.5\\,\\mathrm m$ to the right of a pivot on a horizontal beam. Find its moment about the pivot.",
      "Multiply force by perpendicular distance: $12(0.5)=6\\,\\mathrm{N\\,m}$ clockwise.",
    ],
    [
      "Moment of an angled force",
      "A $20\\,\\mathrm{N}$ force pulls upward at $30^\\circ$ to a horizontal beam, $0.4\\,\\mathrm m$ to the right of the pivot. Find its moment about the pivot.",
      "Use the perpendicular component: $(20\\sin30^\\circ)(0.4)=4\\,\\mathrm{N\\,m}$ anticlockwise.",
    ],
    [
      "Balancing moments",
      "A downward $40\\,\\mathrm{N}$ force acts $2\\,\\mathrm m$ to the left of a pivot. How far to the right should a downward $20\\,\\mathrm{N}$ force act to balance it?",
      "Equate the opposite moments: $40(2)=20d$, so $d=4\\,\\mathrm m$.",
    ],
    [
      "Finding two supports' reactions",
      "A uniform beam weighing $60\\,\\mathrm{N}$ is supported at both ends, 4 m apart. A $40\\,\\mathrm{N}$ load sits 3 m from the left end. Find the support reactions.",
      "Take moments about the left end: $4R_R=60(2)+40(3)$, so $R_R=60\\,\\mathrm{N}$. Vertical equilibrium gives $R_L=100-60=40\\,\\mathrm{N}$.",
    ],
    [
      "Static friction below the limit",
      "A block on horizontal ground has normal reaction $20\\,\\mathrm{N}$ and friction coefficient $0.4$. A horizontal force of $6\\,\\mathrm{N}$ acts on it. Find the friction force if it stays at rest.",
      "The maximum static friction is $0.4(20)=8\\,\\mathrm{N}$. A $6\\,\\mathrm{N}$ friction force opposite the applied force is enough for equilibrium.",
    ],
    [
      "Limiting friction",
      "A block on horizontal ground has normal reaction $50\\,\\mathrm{N}$ and friction coefficient $0.3$. Find the horizontal pull that puts it on the point of sliding.",
      "At limiting equilibrium the pull equals the maximum friction: $F=0.3(50)=15\\,\\mathrm{N}$.",
    ],
    [
      "Resolving forces on an incline",
      "A $2\\,\\mathrm{kg}$ block rests on a $30^\\circ$ slope. With $g=9.8\\,\\mathrm{m\\,s^{-2}}$, find the component of weight down the slope and the normal reaction. No other force acts perpendicular to the slope.",
      "Down the slope, $mg\\sin30^\\circ=9.8\\,\\mathrm{N}$. Perpendicular to it, the reaction balances $mg\\cos30^\\circ=9.8\\sqrt3\\,\\mathrm{N}$.",
    ],
  ],
  "a2-projectiles-and-kinematics": [
    [
      "Resolving launch velocity",
      "A ball is fired at $20\\,\\mathrm{m\\,s^{-1}}$ and $30^\\circ$ above the horizontal. Find its initial horizontal and vertical velocity components.",
      "$u_x=20\\cos30^\\circ=10\\sqrt3\\,\\mathrm{m\\,s^{-1}}$ and $u_y=20\\sin30^\\circ=10\\,\\mathrm{m\\,s^{-1}}$.",
    ],
    [
      "Position after a given time",
      "A projectile's horizontal and vertical launch components are 10 and $9.8\\,\\mathrm{m\\,s^{-1}}$, respectively. Find its position relative to launch after 1 second, using $g=9.8\\,\\mathrm{m\\,s^{-2}}$.",
      "Horizontally $x=10(1)=10\\,\\mathrm m$. Vertically $y=9.8(1)-4.9(1)^2=4.9\\,\\mathrm m$.",
    ],
    [
      "Maximum height",
      "A projectile's initial vertical velocity is $14.7\\,\\mathrm{m\\,s^{-1}}$. Find its height above launch when its vertical velocity reaches zero, with $g=9.8\\,\\mathrm{m\\,s^{-2}}$.",
      "At the top, $0=14.7^2-2(9.8)h$. Therefore $h=11.025\\,\\mathrm m$.",
    ],
    [
      "Time of flight and range",
      "A projectile returns to its launch height. Its horizontal and vertical launch speeds are 12 and $9.8\\,\\mathrm{m\\,s^{-1}}$. Use $g=9.8\\,\\mathrm{m\\,s^{-2}}$ to find the flight time and horizontal range.",
      "At landing, $0=9.8t-4.9t^2$. Use the nonzero solution $t=2\\,\\mathrm s$. The range is $12(2)=24\\,\\mathrm m$.",
    ],
    [
      "Finding the Cartesian trajectory",
      "A projectile has $x=10t$ and $y=15t-4.9t^2$. Eliminate $t$ to write $y$ in terms of $x$.",
      "Substitute $t=x/10$: $y=15(x/10)-4.9(x/10)^2=1.5x-0.049x^2$.",
    ],
    [
      "Differentiating a position vector",
      "A particle has position $\\mathbf r(t)=3t^2\\mathbf i+2t^3\\mathbf j$. Find its velocity and acceleration vectors at $t=2$.",
      "Differentiate component-wise: $\\mathbf v=6t\\mathbf i+6t^2\\mathbf j$, $\\mathbf a=6\\mathbf i+12t\\mathbf j$. At $t=2$, these are $12\\mathbf i+24\\mathbf j$ and $6\\mathbf i+24\\mathbf j$.",
    ],
    [
      "Integrating an acceleration vector",
      "A particle has acceleration $\\mathbf a(t)=2\\mathbf i+6t\\mathbf j$ and initial velocity $\\mathbf i+4\\mathbf j$. Find its velocity vector.",
      "Integrating gives $2t\\mathbf i+3t^2\\mathbf j+\\mathbf C$. Using the initial velocity, $\\mathbf v=(1+2t)\\mathbf i+(4+3t^2)\\mathbf j$.",
    ],
  ],
} as const;
