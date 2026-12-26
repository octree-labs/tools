// Single source of truth for all LaTeX templates
// Used by both frontend and compilation script

export type TemplateCategory =
  | "Academic"
  | "Presentations"
  | "Resume & CV"
  | "Math"
  | "Reports"
  | "Business"
  | "Letters"
  | "Education"
  | "Other";

export interface Template {
  id: number;
  title: string;
  description: string;
  slug: string;
  previewUrl: string;
  code: string;
  category: TemplateCategory;
  /** Optional English-only <title> override for the template page (targets a specific search term). */
  seoTitle?: string;
  /** Optional English-only meta description override for the template page. */
  seoDescription?: string;
}

export const templateCategories: { name: TemplateCategory | "All Templates"; count?: number }[] = [
  { name: "All Templates" },
  { name: "Academic" },
  { name: "Presentations" },
  { name: "Resume & CV" },
  { name: "Math" },
  { name: "Reports" },
  { name: "Business" },
  { name: "Letters" },
  { name: "Education" },
  { name: "Other" },
];

export const templates: Template[] = [
  {
    id: 1,
    title: "Research Paper",
    description: "IEEE-style research paper template",
    slug: "research-paper",
    previewUrl: "/templates/research-paper.pdf",
    category: "Academic",
    code: String.raw`\documentclass[conference]{IEEEtran}
\usepackage{amsmath,amssymb}
\usepackage{graphicx}
\usepackage{cite}

\title{Research Paper Title}
\author{\IEEEauthorblockN{Author Name}
\IEEEauthorblockA{Department\\
University Name\\
Email: author@university.edu}}

\begin{document}

\maketitle

\begin{abstract}
This paper presents a novel approach to [research topic]. Our method achieves significant improvements over existing techniques.
\end{abstract}

\section{Introduction}
Research in [field] has shown that [context].

\section{Related Work}
Previous studies have explored [related work].

\section{Methodology}
Our approach consists of [methodology].

\section{Results}
\begin{figure}[h]
\centering
\caption{Results visualization}
\end{figure}

\section{Conclusion}
We have demonstrated [conclusion].

\begin{thebibliography}{9}
\bibitem{ref1} Author, A. (2023). Title. \textit{Journal}, 1(1), 1-10.
\end{thebibliography}

\end{document}`,
  },
  {
    id: 2,
    title: "Beamer Presentation",
    description: "Academic presentation slides",
    slug: "beamer-presentation",
    previewUrl: "/templates/beamer-presentation.pdf",
    category: "Presentations",
    seoTitle: "Beamer Template: Free LaTeX Beamer Presentation Template",
    seoDescription:
      "Free Beamer presentation template (Madrid theme) for LaTeX and Overleaf. Download or edit online, swap any of the 27 Beamer themes and 14 colour themes.",
    code: String.raw`\documentclass{beamer}
\usetheme{Madrid}
\usecolortheme{default}

\title{Presentation Title}
\author{Your Name}
\institute{University Name}
\date{\today}

\begin{document}

\frame{\titlepage}

\begin{frame}
\frametitle{Table of Contents}
\tableofcontents
\end{frame}

\section{Introduction}
\begin{frame}
\frametitle{Introduction}
\begin{itemize}
\item Point 1
\item Point 2
\item Point 3
\end{itemize}
\end{frame}

\section{Main Content}
\begin{frame}
\frametitle{Main Topic}
Content goes here.
\end{frame}

\section{Conclusion}
\begin{frame}
\frametitle{Conclusion}
Summary of key points.
\end{frame}

\end{document}`,
  },
  {
    id: 3,
    title: "Academic CV",
    description: "Professional academic curriculum vitae",
    slug: "academic-cv",
    previewUrl: "/templates/academic-cv.pdf",
    category: "Resume & CV",
    code: String.raw`\documentclass[11pt,a4paper]{article}
\usepackage[margin=1in]{geometry}
\usepackage{enumitem}
\usepackage{hyperref}

\begin{document}

\begin{center}
{\LARGE \textbf{Your Name}}\\[2mm]
Department | University | Email | Website
\end{center}

\section*{Education}
\begin{itemize}[leftmargin=*]
\item \textbf{Ph.D. in Computer Science}, University Name, 2020
\item \textbf{M.S. in Computer Science}, University Name, 2016
\item \textbf{B.S. in Computer Science}, University Name, 2014
\end{itemize}

\section*{Research Interests}
Machine Learning, Artificial Intelligence, Computer Vision

\section*{Publications}
\begin{enumerate}
\item Author, A. (2023). Paper Title. \textit{Conference/Journal}.
\end{enumerate}

\section*{Teaching Experience}
\textbf{Course Name} - University Name (Year)

\section*{Awards}
\begin{itemize}
\item Award Name, Year
\end{itemize}

\end{document}`,
  },
  {
    id: 4,
    title: "Mathematical Document",
    description: "Math-heavy document with theorems",
    slug: "mathematical-document",
    previewUrl: "/templates/mathematical-document.pdf",
    category: "Math",
    seoTitle: "Mathematical Document LaTeX Template | Free Download",
    code: String.raw`\documentclass{article}
\usepackage{amsmath,amsthm,amssymb}
\usepackage[margin=1in]{geometry}

\newtheorem{theorem}{Theorem}
\newtheorem{lemma}{Lemma}
\newtheorem{definition}{Definition}

\title{Mathematical Document}
\author{Your Name}
\date{\today}

\begin{document}
\maketitle

\begin{abstract}
This document presents mathematical results.
\end{abstract}

\section{Introduction}
Let $f: \mathbb{R} \to \mathbb{R}$ be a function.

\begin{definition}
A function $f$ is continuous if...
\end{definition}

\begin{theorem}
For all $x \in \mathbb{R}$, we have:
\[ \int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2} \]
\end{theorem}

\begin{proof}
The proof follows from...
\end{proof}

\section{Main Results}
Consider the equation:
\begin{equation}
\frac{dy}{dx} = f(x,y)
\end{equation}

\end{document}`,
  },
  {
    id: 5,
    title: "Lab Report",
    description: "Scientific lab report template with abstract, methods, data table, figure and references",
    slug: "lab-report",
    previewUrl: "/templates/lab-report.pdf",
    category: "Reports",
    seoTitle: "Lab Report Template & Example (LaTeX) | Free Download",
    seoDescription:
      "Free lab report template in LaTeX with a worked example: abstract, methods, results table, figure, discussion and references. Preview and download.",
    code: String.raw`\documentclass[12pt]{article}
\usepackage[margin=1in]{geometry}
\usepackage{graphicx}
\usepackage{amsmath}
\usepackage{booktabs}
\usepackage{siunitx}
\usepackage{caption}
\usepackage[hidelinks]{hyperref}

\sisetup{separate-uncertainty=true}

% ---- Title block: edit the course, section and instructor fields ----
\title{Lab Report: Measuring the Acceleration Due to Gravity\\with a Simple Pendulum}
\author{Student Name \\ Lab Partner: Partner Name \\[6pt]
  \normalsize PHYS 101, Section 02 \\
  \normalsize Instructor: Dr.\ Instructor Name}
\date{Experiment performed: 14 March 2026 \\ Report submitted: \today}

\begin{document}
\maketitle

\begin{abstract}
The period of a simple pendulum was measured for six string lengths between
\SI{0.20}{\meter} and \SI{1.20}{\meter} in order to determine the local
acceleration due to gravity, $g$. A linear fit of $T^2$ against $L$ gave
$g = \SI{9.78 \pm 0.12}{\meter\per\second\squared}$, which agrees with the
accepted value of \SI{9.81}{\meter\per\second\squared} within one standard
uncertainty. The main source of error was the timing reaction of the operator.
\end{abstract}

\section{Introduction}
The purpose of this experiment was to determine $g$ from the dependence of a
pendulum's period on its length. For small angular displacements, the period
$T$ of a simple pendulum of length $L$ is given by
\begin{equation}
  T = 2\pi\sqrt{\frac{L}{g}} \qquad\Longrightarrow\qquad T^2 = \frac{4\pi^2}{g}\,L,
  \label{eq:period}
\end{equation}
so a plot of $T^2$ against $L$ should be a straight line through the origin
with slope $4\pi^2/g$ \cite{halliday}. Equation~\eqref{eq:period} holds to
better than \SI{0.5}{\percent} for amplitudes below about \ang{10}
\cite{nelson}.

\section{Materials and Methods}
\subsection{Materials}
\begin{itemize}
  \item Steel bob (\SI{50}{\gram}) on a light inextensible string
  \item Retort stand, clamp and split cork
  \item Metre rule (\SI{\pm 0.5}{\milli\meter}) and digital stopwatch (\SI{\pm 0.01}{\second})
  \item Protractor
\end{itemize}

\subsection{Procedure}
\begin{enumerate}
  \item The string was clamped between the cork halves and the length $L$ from
        the pivot to the centre of the bob was measured with the metre rule.
  \item The bob was displaced by approximately \ang{5} and released from rest.
  \item The time for 20 complete oscillations was recorded and divided by 20
        to obtain the period $T$; this was repeated three times and averaged.
  \item Steps 1--3 were repeated for six lengths between \SI{0.20}{\meter} and
        \SI{1.20}{\meter}.
\end{enumerate}

\section{Results}
The averaged measurements are summarised in Table~\ref{tab:data}.

\begin{table}[htbp]
  \centering
  \caption{Pendulum length, mean period of 20 oscillations and squared period.}
  \label{tab:data}
  \begin{tabular}{S[table-format=1.3] S[table-format=1.3] S[table-format=1.3]}
    \toprule
    {$L$ (\si{\meter})} & {$T$ (\si{\second})} & {$T^2$ (\si{\second\squared})} \\
    \midrule
    0.200 & 0.898 & 0.806 \\
    0.400 & 1.270 & 1.613 \\
    0.600 & 1.556 & 2.421 \\
    0.800 & 1.797 & 3.229 \\
    1.000 & 2.009 & 4.036 \\
    1.200 & 2.201 & 4.844 \\
    \bottomrule
  \end{tabular}
\end{table}

\begin{figure}[htbp]
  \centering
  % Replace the placeholder box with your plot, e.g.
  % \includegraphics[width=0.8\textwidth]{pendulum-plot.pdf}
  \fbox{\parbox[c][5.5cm][c]{0.8\textwidth}{\centering
    Figure placeholder\\[4pt]
    \small Insert a plot of $T^2$ against $L$ with the fitted line here\\
    (\texttt{\textbackslash includegraphics} or a \texttt{pgfplots} axis)}}
  \caption{Squared period $T^2$ as a function of pendulum length $L$. The
    solid line is a least-squares fit of Equation~\eqref{eq:period}.}
  \label{fig:plot}
\end{figure}

A least-squares fit of $T^2$ against $L$ (Figure~\ref{fig:plot}), with each
point weighted by the timing uncertainty of \SI{0.014}{\second} in $T$
(Appendix~\ref{app:calc}), gave a slope of
\SI{4.038 \pm 0.050}{\second\squared\per\meter} and an intercept of
\SI{0.00 \pm 0.03}{\second\squared}. From Equation~\eqref{eq:period},
\begin{equation}
  g = \frac{4\pi^2}{\text{slope}}
    = \frac{4\pi^2}{\SI{4.038}{\second\squared\per\meter}}
    = \SI{9.78 \pm 0.12}{\meter\per\second\squared}.
\end{equation}

\section{Discussion}
The measured value of $g$ agrees with the accepted value of
\SI{9.81}{\meter\per\second\squared} to within \SI{0.3}{\percent}, and the
accepted value lies inside the quoted uncertainty. The dominant source of
uncertainty was the operator's reaction time (about \SI{0.2}{\second} at each
start and stop), which was reduced but not eliminated by timing 20 oscillations
rather than one. The finite size of the bob and the small but non-zero mass of the
string both shift the effective length slightly; timing with a photogate and
using a thinner string would reduce these effects. The fit intercept of
\SI{0.00 \pm 0.03}{\second\squared} is consistent with zero, as predicted.

\section{Conclusion}
Using a simple pendulum and a plot of $T^2$ against $L$, the acceleration due
to gravity was found to be $g = \SI{9.78 \pm 0.12}{\meter\per\second\squared}$,
in agreement with the accepted value. The method confirms the small-angle
relation in Equation~\eqref{eq:period} and could be improved most by replacing
the hand-operated stopwatch with an electronic timer.

\begin{thebibliography}{9}
  \bibitem{halliday} D.~Halliday, R.~Resnick and J.~Walker,
    \emph{Fundamentals of Physics}, 10th ed. Wiley, 2013, ch.~15.
  \bibitem{nelson} R.~A. Nelson and M.~G. Olsson, \lq\lq The pendulum---rich physics
    from a simple system,'' \emph{American Journal of Physics}, vol.~54,
    no.~2, pp.~112--121, 1986.
\end{thebibliography}

\appendix
\section{Sample Calculation}
\label{app:calc}
For $L = \SI{0.600}{\meter}$ the three timed runs for 20 oscillations were
\SI{31.08}{\second}, \SI{31.15}{\second} and \SI{31.13}{\second}, giving a mean
of \SI{31.12}{\second} and $T = 31.12/20 = \SI{1.556}{\second}$. The standard
deviation of the three runs is \SI{0.04}{\second}, or
$\sigma_T = \SI{0.002}{\second}$ per period, but the operator's reaction time
of about \SI{0.2}{\second} at each of the start and stop, combined in
quadrature and divided by 20 oscillations, contributes \SI{0.014}{\second};
this larger value was used as the uncertainty in each $T$. Hence
$T = \SI{1.556 \pm 0.014}{\second}$ and, since $\sigma_{T^2} = 2T\sigma_T$,
$T^2 = \SI{2.421 \pm 0.044}{\second\squared}$.

\end{document}`,
  },
  {
    id: 6,
    title: "Book Chapter",
    description: "Book or thesis chapter template",
    slug: "book-chapter",
    previewUrl: "/templates/book-chapter.pdf",
    category: "Academic",
    code: String.raw`\documentclass[12pt]{report}
\usepackage[margin=1in]{geometry}
\usepackage{graphicx}

\title{Book Title}
\author{Author Name}

\begin{document}

\chapter{Chapter Title}

\section{Introduction}
This chapter discusses...

\section{Background}
Previous research has shown...

\subsection{Subsection Title}
More detailed information...

\section{Main Content}
The key concepts include:
\begin{itemize}
\item Point 1
\item Point 2
\end{itemize}

\section{Conclusion}
This chapter has presented...

\end{document}`,
  },
  {
    id: 7,
    title: "Resume",
    description: "Professional resume template",
    slug: "resume",
    previewUrl: "/templates/resume.pdf",
    category: "Resume & CV",
    seoTitle: "LaTeX Resume Template (Overleaf-Compatible) | Free Download",
    seoDescription:
      "Free one-page LaTeX resume template that compiles unchanged in Overleaf, Octree or any TeX install. Preview the PDF, copy the source, add your experience.",
    code: String.raw`\documentclass[11pt]{article}
\usepackage[margin=0.75in]{geometry}
\usepackage{enumitem}
\usepackage{hyperref}

\pagestyle{empty}

\begin{document}

\begin{center}
{\LARGE \textbf{Your Name}}\\[2mm]
Phone | Email | LinkedIn | GitHub
\end{center}

\section*{Experience}
\textbf{Job Title} \hfill Company Name | City, State | Dates\\
\begin{itemize}[noitemsep]
\item Achieved X by doing Y
\item Led team of Z people
\end{itemize}

\section*{Education}
\textbf{Degree} \hfill University Name | Graduation Date\\
Major, GPA: X.XX

\section*{Skills}
\textbf{Programming:} Python, Java, C++\\
\textbf{Tools:} Git, Docker, AWS

\section*{Projects}
\textbf{Project Name}\\
Description of project and technologies used.

\end{document}`,
  },
  {
    id: 8,
    title: "Grading Rubric",
    description: "Assessment criteria and grading template",
    slug: "grading-rubric",
    previewUrl: "/templates/grading-rubric.pdf",
    category: "Education",
    code: String.raw`\documentclass{article}
\usepackage[margin=1in]{geometry}
\usepackage{array}
\usepackage{xcolor}

\title{Assignment Grading Rubric}
\author{Course Name}
\date{}

\begin{document}
\maketitle

\section*{Grading Criteria}

\begin{table}[h]
\centering
\begin{tabular}{|p{3cm}|p{2cm}|p{8cm}|}
\hline
\textbf{Criterion} & \textbf{Points} & \textbf{Description} \\
\hline
Content & 40 & Demonstrates understanding of concepts \\
\hline
Organization & 20 & Well-structured and logical flow \\
\hline
Writing Quality & 20 & Clear, concise, proper grammar \\
\hline
Citations & 10 & Proper citation format \\
\hline
Formatting & 10 & Follows assignment guidelines \\
\hline
\textbf{Total} & \textbf{100} & \\
\hline
\end{tabular}
\end{table}

\section*{Grading Scale}
\begin{itemize}
\item A: 90-100
\item B: 80-89
\item C: 70-79
\item D: 60-69
\item F: Below 60
\end{itemize}

\end{document}`,
  },
  {
    id: 9,
    title: "Assignment",
    description: "Homework and assignment template",
    slug: "assignment",
    previewUrl: "/templates/assignment.pdf",
    category: "Education",
    code: String.raw`\documentclass{article}
\usepackage[margin=1in]{geometry}
\usepackage{amsmath}
\usepackage{enumitem}

\title{Assignment Title}
\author{Course Name}
\date{Due Date}

\begin{document}
\maketitle

\section{Instructions}
Complete all problems. Show your work for full credit.

\section{Problems}

\subsection*{Problem 1}
Question text here.

\textbf{Solution:}

\subsection*{Problem 2}
Another question.

\textbf{Solution:}

\subsection*{Problem 3}
Mathematical problem:
\[ \int_0^1 x^2 dx = ? \]

\textbf{Solution:}

\section{Submission Guidelines}
Submit via course portal by due date.

\end{document}`,
  },
  {
    id: 10,
    title: "Worksheet",
    description: "Practice problems and exercises template",
    slug: "worksheet",
    previewUrl: "/templates/worksheet.pdf",
    category: "Education",
    code: String.raw`\documentclass{article}
\usepackage[margin=1in]{geometry}
\usepackage{amsmath}
\usepackage{multicol}

\title{Practice Worksheet}
\author{Topic Name}
\date{}

\begin{document}
\maketitle

\section{Practice Problems}

\begin{enumerate}
\item Solve for $x$: $2x + 5 = 13$

\vspace{2cm}

\item Simplify: $(x^2 + 3x - 4)/(x - 1)$

\vspace{2cm}

\item Calculate: $\int_0^{\pi} \sin(x) dx$

\vspace{2cm}

\item Find the derivative of $f(x) = x^3 + 2x^2 - 5x + 1$

\vspace{2cm}

\item Solve the system:
\begin{align*}
2x + y &= 5\\
x - y &= 1
\end{align*}

\vspace{2cm}

\end{enumerate}

\end{document}`,
  },
  {
    id: 11,
    title: "Homework Template",
    description: "Structured homework assignment",
    slug: "homework",
    previewUrl: "/templates/homework.pdf",
    category: "Education",
    seoTitle: "Homework Template for LaTeX & Overleaf | Free Download",
    code: String.raw`\documentclass[12pt]{article}
\usepackage[margin=1in]{geometry}
\usepackage{amsmath,amssymb,amsthm}
\usepackage{fancyhdr}
\usepackage{enumitem}

\pagestyle{fancy}
\fancyhf{}
\lhead{Course Number}
\chead{Homework X}
\rhead{Due Date}
\cfoot{\thepage}

\title{Homework Assignment X}
\author{Student Name\\Student ID}
\date{\today}

\begin{document}

\maketitle

\section*{Problem 1}
\textbf{Question:} Solve the following equation for $x$:
\[ 3x^2 - 7x + 2 = 0 \]

\textbf{Solution:}
Using the quadratic formula:
\[ x = \frac{7 \pm \sqrt{49 - 24}}{6} = \frac{7 \pm 5}{6} \]

Therefore, $x = 2$ or $x = \frac{1}{3}$.

\section*{Problem 2}
\textbf{Question:} Prove that $\sqrt{2}$ is irrational.

\textbf{Solution:}
Assume $\sqrt{2}$ is rational. Then $\sqrt{2} = \frac{p}{q}$ where $p,q$ are integers...

\section*{Problem 3}
\textbf{Question:} Calculate the following integral:
\[ \int_0^{\pi/2} \cos(x) dx \]

\textbf{Solution:}
\[ \int_0^{\pi/2} \cos(x) dx = [\sin(x)]_0^{\pi/2} = 1 - 0 = 1 \]

\end{document}`,
  },
  {
    id: 12,
    title: "Academic Poster (tikzposter)",
    description: "Academic conference poster template",
    slug: "poster",
    previewUrl: "/templates/poster.pdf",
    category: "Presentations",
    seoTitle: "Academic Poster LaTeX Template | Free Download & Preview",
    code: String.raw`\documentclass[25pt,a0paper,portrait]{tikzposter}
\usepackage{amsmath}

\title{Research Title}
\author{Author Names}
\institute{University Name}

\begin{document}

\maketitle

\block{Abstract}{
This research investigates [topic]. Our findings show [results].
}

\begin{columns}
\column{0.5}
\block{Introduction}{
Background information and motivation for the research.
}

\block{Methods}{
\begin{itemize}
\item Method 1
\item Method 2
\item Method 3
\end{itemize}
}

\column{0.5}
\block{Results}{
Key findings and data visualization.
}

\block{Conclusion}{
Summary of contributions and future work.
}
\end{columns}

\block{References}{
[1] Author et al. (2023). Paper title. Journal.
}

\end{document}`,
  },
  {
    id: 13,
    title: "PhD Thesis",
    description: "Comprehensive thesis template with chapters",
    slug: "thesis",
    previewUrl: "/templates/thesis.pdf",
    category: "Academic",
    code: String.raw`\documentclass[12pt,oneside]{book}
\usepackage[margin=1in]{geometry}
\usepackage{amsmath,amsthm,amssymb}
\usepackage{graphicx}
\usepackage{setspace}
\doublespacing

\title{Thesis Title}
\author{Your Name}
\date{Month Year}

\begin{document}

\frontmatter
\maketitle

\chapter*{Abstract}
This thesis presents...

\tableofcontents

\mainmatter

\chapter{Introduction}
\section{Background}
The field of [subject] has...

\section{Research Questions}
This thesis addresses:
\begin{enumerate}
\item Question 1
\item Question 2
\end{enumerate}

\chapter{Literature Review}
Previous work has shown...

\chapter{Methodology}
Our approach consists of...

\chapter{Results}
The findings indicate...

\chapter{Discussion}
These results suggest...

\chapter{Conclusion}
In conclusion...

\backmatter
\begin{thebibliography}{99}
\bibitem{ref1} Author, A. (2023). Title. Journal.
\end{thebibliography}

\end{document}`,
  },
  {
    id: 14,
    title: "Formal Letter",
    description: "Professional business letter template",
    slug: "letter",
    previewUrl: "/templates/letter.pdf",
    category: "Letters",
    code: String.raw`\documentclass[11pt]{letter}
\usepackage[margin=1in]{geometry}

\signature{Your Name}
\address{Your Address\\City, State ZIP}

\begin{document}

\begin{letter}{Recipient Name\\Company/Organization\\Address\\City, State ZIP}

\opening{Dear Recipient Name,}

I am writing to [purpose of letter]. This letter serves to [main point].

In the first paragraph, provide context and introduction to your purpose.

In the second paragraph, provide supporting details, evidence, or explanation.

In the final paragraph, restate your main point and indicate next steps or call to action.

\closing{Sincerely,}

\end{letter}

\end{document}`,
  },
  {
    id: 15,
    title: "Algorithm Pseudocode",
    description: "Algorithm documentation with pseudocode",
    slug: "algorithm",
    previewUrl: "/templates/algorithm.pdf",
    category: "Math",
    seoTitle: "Algorithm Pseudocode LaTeX Template | Free Download",
    code: String.raw`\documentclass[12pt]{article}
\usepackage[margin=1in]{geometry}
\usepackage{amsmath,amssymb}
\usepackage{algorithm}
\usepackage{algpseudocode}
\usepackage{listings}
\usepackage{xcolor}

\title{Algorithm Documentation: \\
{[}Algorithm Name{]}}
\author{Your Name}
\date{\today}

\begin{document}

\maketitle

\section{Overview}
This document presents the [Algorithm Name] algorithm for solving [problem].

\section{Algorithm Description}

\begin{algorithm}
\caption{Algorithm Name}
\begin{algorithmic}[1]
\Procedure{AlgorithmName}{$input$}
    \State $result \gets 0$
    \State $n \gets \text{length}(input)$
    \For{$i \gets 1$ \textbf{to} $n$}
        \If{$condition$}
            \State $result \gets result + input[i]$
        \Else
            \State $result \gets result - input[i]$
        \EndIf
    \EndFor
    \State \Return $result$
\EndProcedure
\end{algorithmic}
\end{algorithm}

\subsection{Complexity Analysis}
\begin{itemize}
\item \textbf{Time Complexity:} $O(n)$ where $n$ is the size of input
\item \textbf{Space Complexity:} $O(1)$ constant extra space
\end{itemize}

\section{Example}
\subsection{Input}
\texttt{input = [1, 2, 3, 4, 5]}

\subsection{Output}
\texttt{result = 15}

\end{document}`,
  },
  {
    id: 16,
    title: "Cover Letter",
    description: "Professional academic and job application cover letter",
    slug: "cover-letter",
    previewUrl: "/templates/cover-letter.pdf",
    category: "Resume & CV",
    seoTitle: "LaTeX Cover Letter & Application Letter Template | Overleaf",
    seoDescription:
      "Free LaTeX cover letter and job application letter template that compiles unchanged in Overleaf, Octree or any TeX install. Preview the PDF and copy the source.",
    code: String.raw`\documentclass[11pt]{letter}
\usepackage[margin=1in]{geometry}
\usepackage{hyperref}

\signature{Your Name}
\address{Your Address\\City, State ZIP\\Phone: (555) 123-4567\\Email: your.email@example.com}

\begin{document}

\begin{letter}{Hiring Manager\\Company Name\\Company Address\\City, State ZIP}

\opening{Dear Hiring Manager,}

I am writing to express my strong interest in the [Position Title] position at [Company Name]. With my background in [field] and [X] years of experience in [relevant area], I am confident I would make a valuable contribution to your team.

In my current role at [Current Company], I have successfully [achievement 1], [achievement 2], and [achievement 3]. These experiences have equipped me with [relevant skills] that directly align with the requirements of this position.

I am particularly drawn to [Company Name] because of [specific reason about company]. I am excited about the opportunity to [what you hope to contribute].

I would welcome the opportunity to discuss how my background, skills, and enthusiasm can contribute to [Company Name]'s continued success. Thank you for considering my application.

\closing{Sincerely,}

\end{letter}

\end{document}`,
  },
  {
    id: 17,
    title: "Journal Article",
    description: "Academic journal article template with sections",
    slug: "journal-article",
    previewUrl: "/templates/journal-article.pdf",
    category: "Academic",
    code: String.raw`\documentclass[12pt]{article}
\usepackage[margin=1in]{geometry}
\usepackage{amsmath,amssymb}
\usepackage{graphicx}
\usepackage{natbib}
\usepackage{authblk}

\title{Article Title: An Investigation of [Topic]}
\author[1]{First Author}
\author[2]{Second Author}
\affil[1]{Department, University Name}
\affil[2]{Department, University Name}

\begin{document}

\maketitle

\begin{abstract}
This study examines [research question]. Our findings reveal [main result] with implications for [field].
\end{abstract}

\textbf{Keywords:} keyword1, keyword2, keyword3

\section{Introduction}
Research in [field] has demonstrated [background]. However, questions remain about [gap].

\section{Literature Review}
Previous studies have investigated [related work] \citep{citation}.

\section{Methodology}
\subsection{Participants}
The study included N participants.

\subsection{Procedure}
Data was collected using [method].

\section{Results}
Our analysis revealed [findings].

\section{Discussion}
These results suggest [interpretation].

\section{Conclusion}
This research contributes [contribution] to the field.

\bibliographystyle{apalike}
\bibliography{references}

\end{document}`,
  },
  {
    id: 18,
    title: "Course Syllabus",
    description: "Comprehensive course syllabus template",
    slug: "syllabus",
    previewUrl: "/templates/syllabus.pdf",
    category: "Education",
    code: String.raw`\documentclass[11pt]{article}
\usepackage[margin=1in]{geometry}
\usepackage{hyperref}
\usepackage{array}
\usepackage{xcolor}

\definecolor{headercolor}{RGB}{0,51,102}

\title{\textbf{Course Name: Course Number}}
\author{Instructor Name\\Department\\Email: instructor@university.edu}
\date{Semester Year}

\begin{document}

\maketitle

\section*{Course Information}
\textbf{Time:} Monday/Wednesday 10:00-11:30 AM\\
\textbf{Location:} Room 123\\
\textbf{Office Hours:} Tuesday 2-4 PM or by appointment

\section*{Course Description}
This course provides an introduction to [subject]. Students will learn [objectives].

\section*{Learning Objectives}
By the end of this course, students will be able to:
\begin{enumerate}
\item Objective 1
\item Objective 2
\item Objective 3
\end{enumerate}

\section*{Required Materials}
\begin{itemize}
\item Textbook: Title by Author
\item Additional readings provided online
\end{itemize}

\section*{Grading}
\begin{tabular}{lr}
Homework (weekly) & 30\% \\
Midterm Exam & 25\% \\
Final Exam & 25\% \\
Project & 20\% \\
\end{tabular}

\section*{Course Schedule}
\begin{center}
\begin{tabular}{|l|l|l|}
\hline
\textbf{Week} & \textbf{Topic} & \textbf{Assignment} \\
\hline
1 & Introduction & Reading Chapter 1 \\
2 & Topic 2 & HW 1 Due \\
\hline
\end{tabular}
\end{center}

\section*{Course Policies}
\textbf{Attendance:} Regular attendance is expected.\\
\textbf{Late Work:} 10\% deduction per day late.\\
\textbf{Academic Integrity:} All work must be your own.

\end{document}`,
  },
  {
    id: 19,
    title: "Research Proposal",
    description: "Research proposal template with abstract, research questions, literature review, methodology, timeline, budget and references",
    slug: "research-proposal",
    previewUrl: "/templates/research-proposal.pdf",
    category: "Academic",
    seoTitle: "Research Proposal Template & Example (LaTeX) | Free Download",
    seoDescription:
      "Free research proposal template in LaTeX with a complete example: abstract, research questions, literature review, methodology, timeline and budget.",
    code: String.raw`\documentclass[11pt]{article}
\usepackage[margin=1in]{geometry}
\usepackage{amsmath}
\usepackage{amssymb}
\usepackage{graphicx}
\usepackage{booktabs}
\usepackage{array}
\usepackage[round]{natbib}
\usepackage[hidelinks]{hyperref}

% ---- Title block: edit the title, applicant, supervisor and department ----
\title{Research Proposal: The Effect of Spaced Repetition on\\
  Vocabulary Retention in Adult Second-Language Learners}
\author{Your Name \\[4pt]
  \normalsize Supervisor: Dr.\ Supervisor Name \\
  \normalsize Department of Linguistics, University Name \\
  \normalsize \texttt{your.email@university.edu}}
\date{Submitted: \today}

\begin{document}
\maketitle

\begin{abstract}
Learners forget a large share of newly studied second-language words within
weeks. Laboratory research shows that spacing practice over time improves
retention, but classroom studies with adult learners have used short retention
intervals and have not compared equal and expanding schedules directly. This
project proposes a pre-registered experiment in which 120 adult learners study
60 unfamiliar nouns under a massed, an equal-spaced or an expanding-spaced
schedule, with retention tested one and four weeks later.
\end{abstract}

\section{Introduction and Background}
Knowing a word means being able to retrieve its form and meaning long after the
lesson in which it was first met \citep{nation2013}. The forgetting curve
measured by \citet{ebbinghaus1885} shows that most of what is learned is lost
within days unless it is practised again. The spacing effect, in which study
distributed over time produces better long-term retention than the same amount
of study in one session, is among the most robust findings in memory research
\citep{cepeda2006}. It remains unclear, however, how
spacing should be scheduled for second-language vocabulary: comparisons of
expanding and equal schedules have produced mixed results, and most of them
measured retention after a week or less \citep{nakata2015}. This proposal
addresses that gap with a four-week retention interval and enrolled adult
learners.

\section{Research Questions and Hypotheses}
\begin{enumerate}
  \item[\textbf{RQ1}] Does spacing retrieval practice over several days improve
        retention of new vocabulary at one and four weeks, compared with massed
        practice of the same duration? \textbf{H1:} Both spaced conditions will
        outperform the massed condition at both delays.
  \item[\textbf{RQ2}] Does an expanding schedule produce better retention than
        an equal-interval schedule? \textbf{H2:} Expanding spacing will yield
        higher cued recall than equal spacing at four weeks, with no reliable
        difference at one week.
  \item[\textbf{RQ3}] Is the benefit of spacing moderated by prior proficiency?
        \textbf{H3:} The advantage of spaced over massed practice will be larger
        for lower-proficiency learners.
\end{enumerate}

\section{Literature Review}
The meta-analysis by \citet{cepeda2006} of 317 experiments on distributed
practice found that spaced study improved verbal recall in almost every
comparison and that the optimal gap between sessions grows with the retention
interval.
\citet{karpicke2008} showed that repeated testing of foreign-language word pairs
produced about 80\,\% recall after one week, against roughly 35\,\% for repeated
study alone. Within second-language research, \citet{nation2013} argues that
vocabulary programmes should plan repeated retrieval of each word, but the
studies that have tested specific schedules used few items and short retention
intervals: \citet{nakata2015} found only a limited advantage for expanding over
equal spacing with 20 word pairs and a one-week delayed test. No study has
combined a four-week retention interval with a direct comparison of all three
schedules.

\section{Methodology}
\subsection{Design}
The study is a pre-registered, between-subjects experiment with three
conditions: \emph{massed}, \emph{equal-spaced} and \emph{expanding-spaced}
retrieval practice. Each participant completes six retrieval attempts per word:
all six in one 60-minute session (massed), two in each of three 20-minute
sessions on days 1, 4 and 7 (equal-spaced), or on days 1, 2 and 7
(expanding-spaced). Retention is tested one and four weeks after the last session.

\subsection{Participants}
A power analysis for the three-group comparison that underlies H1
(G*Power~3.1, one-way ANOVA; medium-to-large effect size $f = 0.30$,
$\alpha = 0.05$, power $= 0.80$) requires 111 participants. We will recruit 120
adult learners (40 per condition) from beginner and lower-intermediate courses at
the university language centre to allow for attrition. Ethics approval will
precede recruitment and participants will give written consent.

\subsection{Materials and Procedure}
Sixty concrete nouns from a language unfamiliar to all participants (Finnish)
are paired with English translations. Session 1 begins with a 40-item
proficiency test and one study exposure to all 60 words. In each retrieval
attempt the English meaning is shown, the learner types the Finnish form and
receives the correct answer as feedback. The delayed tests consist of cued
recall of the form from the meaning and a four-option meaning recognition test,
run in the same browser-based training platform as the practice sessions.

\subsection{Data Analysis}
Item-level accuracy will be analysed with mixed-effects logistic regression,
with condition, delay and their interaction as fixed effects, proficiency as a
continuous moderator, and random intercepts for participants and items. The
hypotheses and analysis script will be pre-registered on the Open Science
Framework before data collection begins.

\subsection{Timeline}
Table~\ref{tab:timeline} shows the planned twelve-month schedule.

\begin{table}[htbp]
  \centering
  \caption{Project timeline; filled cells mark the active quarters.}
  \label{tab:timeline}
  \small
  \begin{tabular}{c >{\raggedright\arraybackslash}p{6.4cm} c c c c}
    \toprule
    Phase & Activity & Months 1--3 & 4--6 & 7--9 & 10--12 \\
    \midrule
    1 & Ethics approval, stimuli and pilot study & $\blacksquare$ & & & \\
    2 & Recruitment and training sessions & & $\blacksquare$ & $\blacksquare$ & \\
    3 & One- and four-week retention tests & & & $\blacksquare$ & $\blacksquare$ \\
    4 & Analysis, thesis writing and dissemination & & & & $\blacksquare$ \\
    \bottomrule
  \end{tabular}
\end{table}

\section{Expected Outcomes and Significance}
We expect both spaced conditions to retain substantially more words than the
massed condition at four weeks, with a small further advantage for the expanding
schedule. If H3 is supported, lower-proficiency learners gain the most from
spaced retrieval. The project will produce a master's thesis, a
journal article, an open dataset and a review schedule that teachers and
spaced-repetition software can adopt directly.

\section{Budget}
Table~\ref{tab:budget} summarises the requested funding.

\begin{table}[htbp]
  \centering
  \caption{Requested budget.}
  \label{tab:budget}
  \small
  \begin{tabular}{l r}
    \toprule
    Item & Amount (USD) \\
    \midrule
    Participant compensation (120 participants $\times$ \$40) & 4,800 \\
    Research assistant (200 hours $\times$ \$20) & 4,000 \\
    Training platform licence (12 months) & 600 \\
    Conference travel and dissemination & 1,500 \\
    Open-access publication fee & 2,000 \\
    \midrule
    \textbf{Total} & \textbf{12,900} \\
    \bottomrule
  \end{tabular}
\end{table}

\begin{thebibliography}{9}
  \bibitem[Cepeda et al.(2006)]{cepeda2006}
    Cepeda, N.~J., Pashler, H., Vul, E., Wixted, J.~T., and Rohrer, D. (2006).
    Distributed practice in verbal recall tasks: A review and quantitative
    synthesis. \emph{Psychological Bulletin}, 132(3), 354--380.
  \bibitem[Ebbinghaus(1885)]{ebbinghaus1885}
    Ebbinghaus, H. (1885). \emph{\"Uber das Ged\"achtnis: Untersuchungen zur
    experimentellen Psychologie}. Leipzig: Duncker \& Humblot.
  \bibitem[Karpicke and Roediger(2008)]{karpicke2008}
    Karpicke, J.~D., and Roediger, H.~L. (2008). The critical importance of
    retrieval for learning. \emph{Science}, 319(5865), 966--968.
  \bibitem[Nakata(2015)]{nakata2015}
    Nakata, T. (2015). Effects of expanding and equal spacing on second language
    vocabulary learning: Does gradually increasing spacing increase vocabulary
    learning? \emph{Studies in Second Language Acquisition}, 37(4), 677--711.
  \bibitem[Nation(2013)]{nation2013}
    Nation, I.~S.~P. (2013). \emph{Learning Vocabulary in Another Language}
    (2nd ed.). Cambridge: Cambridge University Press.
\end{thebibliography}

\end{document}`,
  },
  {
    id: 20,
    title: "Academic Essay",
    description: "Structured essay with argument and analysis",
    slug: "essay",
    previewUrl: "/templates/essay.pdf",
    category: "Academic",
    code: String.raw`\documentclass[12pt]{article}
\usepackage[margin=1in]{geometry}
\usepackage{setspace}
\usepackage{natbib}
\doublespacing

\title{Essay Title: An Analysis of [Topic]}
\author{Student Name\\Course Name\\Professor Name}
\date{\today}

\begin{document}

\maketitle

\section*{Introduction}

The question of [topic] has been a subject of considerable debate in [field]. While some scholars argue [position A], others contend [position B]. This essay argues that [thesis statement]. Through examination of [evidence], this analysis will demonstrate [main argument].

The significance of this topic extends beyond [narrow context] to [broader implications]. Understanding [topic] is essential because [importance].

\section*{First Main Point}

To begin, [first argument]. As \citet{author} argues, "[quote]" (p. XX). This perspective is supported by [evidence].

Moreover, [supporting point]. The relationship between [concept A] and [concept B] reveals [insight].

\section*{Second Main Point}

Furthermore, [second argument]. Research by \citet{author2} demonstrates [finding].

\section*{Counterarguments}

While the evidence strongly supports the thesis, it is important to consider opposing viewpoints. Some scholars argue [counterargument] \citep{citationcounter}.

However, this critique overlooks [response]. When these limitations are considered, [how your argument remains stronger].

\section*{Conclusion}

In conclusion, this essay has demonstrated that [restate thesis]. Through examination of [summary], it is clear that [conclusion].

Ultimately, [final thought]. As \citet{author} reminds us, "[quote]" (p. XX).

\bibliographystyle{apalike}
\bibliography{references}

\end{document}`,
  },
  {
    id: 21,
    title: "Research Statement",
    description: "Academic research statement for job applications",
    slug: "research-statement",
    previewUrl: "/templates/research-statement.pdf",
    category: "Academic",
    code: String.raw`\documentclass[11pt]{article}
\usepackage[margin=1in]{geometry}
\usepackage{amsmath,amssymb}
\usepackage{graphicx}
\usepackage{hyperref}
\usepackage{titlesec}

\titleformat{\section}{\large\bfseries}{}{0em}{}
\titleformat{\subsection}{\normalsize\bfseries}{}{0em}{}

\title{\textbf{Research Statement}}
\author{Your Name\\
Department of Computer Science\\
University Name\\
your.email@university.edu}
\date{}

\begin{document}

\maketitle

\section{Overview}

My research focuses on machine learning with particular emphasis on neural networks. Over the past 5 years, I have developed expertise in deep learning, contributing 15 publications to leading journals and conferences. My work addresses fundamental questions about model interpretability, with applications in healthcare and autonomous systems.

The central theme unifying my research is developing trustworthy AI systems. This work has been supported by NSF and NIH grants and has led to collaborations with researchers at MIT and Stanford.

\section{Research Background and Motivation}

The field of artificial intelligence has seen remarkable advances in recent years. My research is motivated by the observation that current AI systems lack transparency and explainability.

\section{Past Research}

My doctoral dissertation examined interpretable machine learning methods. The key contribution was developing a novel approach to neural network visualization that improved model understanding by 40\%.

\section{Current Research}

My current research program consists of three interconnected projects investigating robust AI, fair machine learning, and explainable AI systems.

\section{Future Research Directions}

Looking ahead 3-5 years, I plan to pursue research in trustworthy AI, focusing on safety, fairness, and interpretability.

\section{Conclusion}

My research program addresses fundamental questions in AI while maintaining strong connections to real-world applications in healthcare and autonomous systems.

\section*{Selected Publications}

\begin{enumerate}
\item Author, A. (2023). Novel Approaches to Neural Network Interpretability. \textit{Journal of Machine Learning Research}, 24(1), 1-25.
\item Author, A., \& Collaborator, B. (2022). Trustworthy AI Systems. \textit{Conference on Neural Information Processing Systems}.
\end{enumerate}

\end{document}`,
  },
  {
    id: 22,
    title: "Dissertation",
    description: "Complete PhD dissertation template",
    slug: "dissertation",
    previewUrl: "/templates/dissertation.pdf",
    category: "Academic",
    code: String.raw`\documentclass[12pt,oneside]{book}
\usepackage[utf8]{inputenc}
\usepackage[margin=1in]{geometry}
\usepackage{amsmath,amssymb,amsthm}
\usepackage{graphicx}
\usepackage[hidelinks]{hyperref}
\usepackage{setspace}
\usepackage{tocbibind}

\doublespacing

\title{Advances in Machine Learning}
\author{Your Full Name}
\date{May 2025}

\begin{document}

\frontmatter

\begin{titlepage}
\begin{center}
\vspace*{1cm}

{\Large \textbf{ADVANCES IN MACHINE LEARNING:\\
A COMPREHENSIVE INVESTIGATION}}

\vspace{1.5cm}

by

\vspace{0.5cm}

{\large Your Full Name}

\vfill

A dissertation submitted in partial fulfillment\\
of the requirements for the degree of

\vspace{0.5cm}

Doctor of Philosophy

\vspace{0.5cm}

in

\vspace{0.5cm}

Computer Science

\vspace{1cm}

{\large University Name}

{\large May 2025}

\end{center}
\end{titlepage}

\chapter*{Acknowledgments}

I would like to express my deepest gratitude to my advisor, Dr. Smith, for their guidance and support throughout this journey.

\chapter*{Abstract}

This dissertation investigates novel approaches to deep learning. The primary objective is to develop more efficient and interpretable neural network architectures.

\tableofcontents

\mainmatter

\chapter{Introduction}

\section{Background and Motivation}

The field of machine learning has undergone significant transformation in recent years with the rise of deep learning.

\chapter{Literature Review}

\section{Theoretical Frameworks}

This chapter reviews existing work in neural network theory and optimization.

\chapter{Methodology}

\section{Research Design}

This dissertation employs a mixed-methods approach combining theoretical analysis and empirical evaluation.

\chapter{Results}

\section{Findings}

Our experiments demonstrate significant improvements in model accuracy and efficiency.

\chapter{Discussion}

\section{Implications}

These findings have important implications for both theory and practice in machine learning.

\chapter{Conclusion}

\section{Summary}

This dissertation has presented novel approaches to neural network design that achieve state-of-the-art results.

\backmatter

\begin{thebibliography}{9}
\bibitem{example} Author, A. (2023). Example Paper. \textit{Journal}, 1(1), 1-10.
\end{thebibliography}

\end{document}`,
  },
  {
    id: 23,
    title: "White Paper",
    description: "Professional white paper template",
    slug: "white-paper",
    previewUrl: "/templates/white-paper.pdf",
    category: "Academic",
    code: String.raw`\documentclass[11pt]{article}
\usepackage[margin=1in]{geometry}
\usepackage{graphicx}
\usepackage{xcolor}
\usepackage{titlesec}
\usepackage{hyperref}
\usepackage{tcolorbox}

\definecolor{primarycolor}{RGB}{0,51,102}

\titleformat{\section}{\Large\bfseries\color{primarycolor}}{\thesection}{1em}{}

\setlength{\parindent}{0pt}

\begin{document}

\begin{titlepage}
\begin{center}
\vspace*{2cm}

{\Huge \textbf{\color{primarycolor} AI-Powered Solutions:\\
Transform Your Business}}

\vspace{1cm}

{\Large \textit{A Comprehensive Guide to Modern AI}}

\vspace{2cm}

{\large TechCorp Industries}

\vspace{0.5cm}

{\large November 2025}

\vfill

\begin{tcolorbox}[colback=gray!10,colframe=primarycolor,width=0.8\textwidth]
\textbf{Executive Summary}\\[0.2cm]
This white paper examines how artificial intelligence is transforming business operations and presents practical solutions for implementation.
\end{tcolorbox}

\end{center}
\end{titlepage}

\section{Executive Summary}

In today's rapidly evolving technology landscape, organizations face mounting pressure to adopt AI and automation. This white paper explores practical AI solutions and demonstrates how they can drive business value.

\section{The Challenge}

Organizations today struggle with increasing data volumes, competitive pressure, and the need for faster decision-making.

\section{The Solution}

Our AI platform addresses these challenges through intelligent automation, predictive analytics, and real-time insights.

\section{Benefits}

Organizations implementing our solution can expect:
\begin{itemize}
\item 40\% reduction in operational costs
\item 60\% improvement in decision-making speed
\item 25\% increase in customer satisfaction
\end{itemize}

\section{Case Study}

Company XYZ implemented our solution and achieved \$5M in annual savings within the first year.

\section{Conclusion}

The AI landscape is changing rapidly. Organizations that take action now will be well-positioned for future success.

\end{document}`,
  },
  {
    id: 24,
    title: "Leaflet/Brochure",
    description: "Professional marketing leaflet template",
    slug: "leaflet",
    previewUrl: "/templates/leaflet.pdf",
    category: "Business",
    code: String.raw`\documentclass[a4paper,12pt]{article}
\usepackage[margin=0.5in]{geometry}
\usepackage{multicol}
\usepackage{graphicx}
\usepackage{xcolor}
\usepackage{tcolorbox}

\definecolor{maincolor}{RGB}{0,102,204}

\setlength{\parindent}{0pt}

\pagestyle{empty}

\begin{document}

\begin{center}
{\Huge \textbf{\color{maincolor} TECHSOLUTIONS}}\\[0.3cm]
{\Large \textit{Your Partner in Digital Transformation}}
\end{center}

\vspace{0.5cm}

\begin{multicols}{2}

\section*{\color{maincolor} What We Do}

We help businesses leverage technology to achieve their goals through custom software development, cloud solutions, and AI consulting.

We specialize in:
\begin{itemize}
\item Custom Software Development
\item Cloud Migration \& Management
\item AI \& Machine Learning Solutions
\item Digital Transformation Consulting
\end{itemize}

\columnbreak

\section*{\color{maincolor} Contact Us}

Ready to transform your business?

\textbf{Phone:} (555) 123-4567\\
\textbf{Email:} info@techsolutions.com\\
\textbf{Website:} www.techsolutions.com\\
\textbf{Address:} 123 Tech Street\\
San Francisco, CA 94102

\end{multicols}

\vspace{0.5cm}

\begin{center}
\begin{tcolorbox}[colback=maincolor,colframe=maincolor,colupper=white,width=0.8\textwidth]
\centering
\textbf{\Large Special Offer: 20\% Off First Project!}\\[0.2cm]
{\Huge Call Now: (555) 123-4567}\\[0.2cm]
Limited time - Book your free consultation today
\end{tcolorbox}
\end{center}

\vspace{0.3cm}

\section*{\color{maincolor} Why Choose Us?}

\begin{multicols}{3}
\textbf{Experience}\\
15+ years serving Fortune 500 companies

\columnbreak

\textbf{Quality}\\
ISO 9001 certified with 99\% satisfaction

\columnbreak

\textbf{Support}\\
24/7 dedicated customer support team
\end{multicols}

\end{document}`,
  },
  {
    id: 25,
    title: "Technical Report",
    description: "Technical research report template",
    slug: "technical-report",
    previewUrl: "/templates/technical-report.pdf",
    category: "Reports",
    code: String.raw`\documentclass[11pt]{report}
\usepackage[margin=1in]{geometry}
\usepackage{amsmath,amssymb}
\usepackage{graphicx}
\usepackage{booktabs}
\usepackage{listings}
\usepackage{xcolor}
\usepackage{hyperref}

\definecolor{codegreen}{rgb}{0,0.6,0}

\lstdefinestyle{codestyle}{
    backgroundcolor=\color{gray!10},   
    basicstyle=\ttfamily\footnotesize,
    breaklines=true,
    numbers=left
}

\lstset{style=codestyle}

\begin{document}

\begin{titlepage}
\begin{center}

\vspace*{2cm}

{\Large \textbf{TECHNICAL REPORT}}

\vspace{1cm}

{\Huge \textbf{System Architecture Analysis:\\
Cloud-Native Platform}}

\vspace{1.5cm}

{\large Report No.: TR-2025-001}

\vspace{1cm}

{\large Prepared by:\\
Engineering Team}

\vspace{1cm}

{\large November 2025}

\vfill

\textbf{Classification:} Internal\\
\textbf{Project Code:} CN-2025-Q4

\end{center}
\end{titlepage}

\tableofcontents

\chapter{Executive Summary}

This technical report describes the architecture and implementation of our cloud-native platform.

\textbf{Key Findings:}
\begin{itemize}
\item Achieved 99.9\% uptime across all services
\item Reduced latency by 45\% through optimization
\item Successfully scaled to handle 10M requests/day
\end{itemize}

\chapter{Introduction}

\section{Background}

Our organization needed a scalable, reliable platform to support growing user demand.

\section{Objectives}

The primary objectives are:
\begin{enumerate}
\item Design highly available microservices architecture
\item Implement automated deployment pipeline
\item Ensure security and compliance standards
\end{enumerate}

\chapter{System Architecture}

\section{Overview}

The system consists of multiple microservices deployed on Kubernetes, with Redis caching and PostgreSQL databases.

\chapter{Implementation}

\section{Technology Stack}

\begin{itemize}
\item Backend: Node.js, Python
\item Frontend: React, Next.js
\item Infrastructure: AWS, Kubernetes
\item Monitoring: Prometheus, Grafana
\end{itemize}

\chapter{Results}

\section{Performance Metrics}

\begin{table}[h]
\centering
\caption{System Performance}
\begin{tabular}{@{}lcc@{}}
\toprule
\textbf{Metric} & \textbf{Target} & \textbf{Actual} \\
\midrule
Uptime & 99.9\% & 99.95\% \\
Latency & $<$100\,ms & 65\,ms \\
Throughput & 10M/day & 12M/day \\
\bottomrule
\end{tabular}
\end{table}

\chapter{Conclusion}

\section{Summary}

This report presented our cloud-native architecture which successfully met all performance and reliability targets.

\begin{thebibliography}{9}
\bibitem{k8s} Kubernetes Documentation. (2025). \textit{kubernetes.io}
\end{thebibliography}

\end{document}`,
  },
  {
    id: 26,
    title: "Math Exercises",
    description: "Practice problems and exercises for mathematics",
    slug: "math-exercises",
    previewUrl: "/templates/math-exercises.pdf",
    category: "Math",
    code: String.raw`\documentclass[12pt]{article}
\usepackage[margin=1in]{geometry}
\usepackage{amsmath,amssymb,amsthm}
\usepackage{enumitem}

\title{Math Exercises}
\author{Course Name}
\date{}

\newtheorem{exercise}{Exercise}

\begin{document}
\maketitle

\section{Algebra}

\begin{exercise}
Solve for $x$: $2x^2 - 5x + 3 = 0$
\end{exercise}

\vspace{1cm}

\begin{exercise}
Simplify: $\frac{x^2 - 4}{x^2 + 4x + 4}$
\end{exercise}

\vspace{1cm}

\section{Calculus}

\begin{exercise}
Find the derivative of $f(x) = \sin(x^2) \cdot e^x$
\end{exercise}

\vspace{1cm}

\begin{exercise}
Evaluate: $\int_0^{\pi} \sin^2(x) dx$
\end{exercise}

\vspace{1cm}

\section{Linear Algebra}

\begin{exercise}
Find the eigenvalues of the matrix:
\[
A = \begin{pmatrix}
2 & 1 \\
1 & 2
\end{pmatrix}
\]
\end{exercise}

\vspace{1cm}

\begin{exercise}
Determine if the following vectors are linearly independent:
\[
\mathbf{v}_1 = \begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix}, \quad
\mathbf{v}_2 = \begin{pmatrix} 2 \\ 4 \\ 5 \end{pmatrix}
\]
\end{exercise}

\end{document}`,
  },
  {
    id: 27,
    title: "Math Notes",
    description: "Structured lecture notes for mathematics courses",
    slug: "math-notes",
    previewUrl: "/templates/math-notes.pdf",
    category: "Math",
    code: String.raw`\documentclass[11pt]{article}
\usepackage[margin=1in]{geometry}
\usepackage{amsmath,amssymb,amsthm}
\usepackage{fancyhdr}
\usepackage{xcolor}

\pagestyle{fancy}
\fancyhf{}
\lhead{Math Course}
\chead{Lecture Notes}
\rhead{Date}
\cfoot{\thepage}

\newtheorem{theorem}{Theorem}[section]
\newtheorem{lemma}[theorem]{Lemma}
\newtheorem{proposition}[theorem]{Proposition}
\newtheorem{corollary}[theorem]{Corollary}

\theoremstyle{definition}
\newtheorem{definition}[theorem]{Definition}
\newtheorem{example}[theorem]{Example}

\theoremstyle{remark}
\newtheorem{remark}[theorem]{Remark}
\newtheorem{note}[theorem]{Note}

\title{Lecture X: Topic Name}
\author{Professor Name}
\date{Lecture Date}

\begin{document}
\maketitle

\section{Introduction}

Today we will study [topic]. The main goal is to understand [objective].

\section{Main Concepts}

\begin{definition}
A function $f: X \to Y$ is called \textbf{continuous} if for every open set $V \subseteq Y$, the preimage $f^{-1}(V)$ is open in $X$.
\end{definition}

\begin{theorem}
Every continuous function from a compact space to a Hausdorff space is closed.
\end{theorem}

\begin{proof}
Let $f: X \to Y$ be continuous where $X$ is compact and $Y$ is Hausdorff...
\end{proof}

\begin{example}
Consider the function $f(x) = x^2$ on $\mathbb{R}$. This function is continuous because...
\end{example}

\begin{remark}
The converse of the theorem is not always true.
\end{remark}

\section{Important Results}

\begin{lemma}
If $f$ is continuous and $K$ is compact, then $f(K)$ is compact.
\end{lemma}

\section{Exercises}

\begin{enumerate}
\item Prove that composition of continuous functions is continuous.
\item Show that $f(x) = \sin(x)$ is uniformly continuous on $\mathbb{R}$.
\end{enumerate}

\end{document}`,
  },
  {
    id: 28,
    title: "Math Exam",
    description: "Formal mathematics examination template",
    slug: "math-exam",
    previewUrl: "/templates/math-exam.pdf",
    category: "Math",
    code: String.raw`\documentclass[12pt]{article}
\usepackage[margin=1in]{geometry}
\usepackage{amsmath,amssymb,amsthm}
\usepackage{fancyhdr}

\pagestyle{fancy}
\fancyhf{}
\lhead{Math 101}
\chead{Final Exam}
\rhead{Fall 2025}
\cfoot{\thepage}

\renewcommand{\headrulewidth}{0.4pt}

\begin{document}

\begin{center}
{\Large \textbf{Mathematics 101 - Final Examination}}\\[0.3cm]
{\large Fall Semester 2025}\\[0.5cm]
\end{center}

\noindent
\textbf{Name:} \underline{\hspace{8cm}}\\[0.3cm]
\textbf{Student ID:} \underline{\hspace{8cm}}\\[0.5cm]

\noindent
\textbf{Instructions:}
\begin{itemize}
\item This exam has 5 problems worth 100 points total.
\item Show all work for full credit.
\item You have 120 minutes to complete this exam.
\item No calculators or notes allowed.
\end{itemize}

\vspace{0.5cm}

\begin{center}
\begin{tabular}{|c|c|c|}
\hline
\textbf{Problem} & \textbf{Points} & \textbf{Score} \\
\hline
1 & 20 & \\
\hline
2 & 20 & \\
\hline
3 & 20 & \\
\hline
4 & 20 & \\
\hline
5 & 20 & \\
\hline
\textbf{Total} & \textbf{100} & \\
\hline
\end{tabular}
\end{center}

\vspace{1cm}

\noindent
\textbf{Problem 1.} (20 points) Solve the following equation for $x$:
\[
3x^2 - 7x + 2 = 0
\]

\vspace{4cm}

\noindent
\textbf{Problem 2.} (20 points) Find the derivative of:
\[
f(x) = \frac{\sin(x)}{x^2 + 1}
\]

\vspace{4cm}

\noindent
\textbf{Problem 3.} (20 points) Evaluate the integral:
\[
\int_0^1 x e^{x^2} dx
\]

\newpage

\noindent
\textbf{Problem 4.} (20 points) Prove that if $a$ and $b$ are even integers, then $a + b$ is even.

\vspace{6cm}

\noindent
\textbf{Problem 5.} (20 points) Find the limit:
\[
\lim_{x \to 0} \frac{\sin(3x)}{2x}
\]

\end{document}`,
  },
  {
    id: 29,
    title: "Math Problem Set",
    description: "Weekly problem set assignments for mathematics",
    slug: "math-problem-set",
    previewUrl: "/templates/math-problem-set.pdf",
    category: "Math",
    code: String.raw`\documentclass[12pt]{article}
\usepackage[margin=1in]{geometry}
\usepackage{amsmath,amssymb,amsthm}
\usepackage{enumitem}

\title{Problem Set X}
\author{Math Course\\Due: Date}
\date{}

\begin{document}
\maketitle

\section*{Instructions}
\begin{itemize}
\item Write your solutions clearly and legibly.
\item Show all work for full credit.
\item Collaboration is allowed, but write your own solutions.
\item Due at the beginning of class on the due date.
\end{itemize}

\section*{Problems}

\begin{enumerate}[leftmargin=*]
\item \textbf{(10 points)} 
Let $f(x) = x^3 - 3x^2 + 2x - 1$. Find all critical points and determine their nature (local maximum, local minimum, or neither).

\item \textbf{(15 points)}
Prove that for all $n \geq 1$:
\[
1 + 2 + 3 + \cdots + n = \frac{n(n+1)}{2}
\]

\item \textbf{(15 points)}
Let $A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$. Find $A^{-1}$ and verify your answer.

\item \textbf{(20 points)}
Determine whether the series converges or diverges:
\[
\sum_{n=1}^{\infty} \frac{n^2}{n^3 + 1}
\]
Justify your answer.

\item \textbf{(20 points)}
Let $f: \mathbb{R} \to \mathbb{R}$ be defined by $f(x) = x^2$.
\begin{enumerate}[label=(\alph*)]
\item Show that $f$ is continuous at every point.
\item Is $f$ uniformly continuous on $\mathbb{R}$? Prove or give a counterexample.
\end{enumerate}

\item \textbf{(20 points)}
Evaluate the following integral:
\[
\int_0^{\pi/2} \frac{\sin(x)}{1 + \cos^2(x)} dx
\]

\end{enumerate}

\section*{Bonus Problem (Optional)}

\textbf{(10 points)} Prove or disprove: If $f$ and $g$ are uniformly continuous functions on $\mathbb{R}$, then $f \cdot g$ is uniformly continuous on $\mathbb{R}$.

\end{document}`,
  },
  {
    id: 30,
    title: "Math Cheat Sheet",
    description: "Compact reference sheet for formulas and theorems",
    slug: "math-cheat-sheet",
    previewUrl: "/templates/math-cheat-sheet.pdf",
    category: "Math",
    code: String.raw`\documentclass[10pt,landscape]{article}
\usepackage[margin=0.5in]{geometry}
\usepackage{amsmath,amssymb}
\usepackage{multicol}
\usepackage{xcolor}

\setlength{\parindent}{0pt}
\setlength{\columnseprule}{0.4pt}

\begin{document}

\begin{center}
{\Large \textbf{Mathematics Cheat Sheet}}
\end{center}

\begin{multicols}{3}

\section*{Algebra}

\textbf{Quadratic Formula:}
\[
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
\]

\textbf{Binomial Theorem:}
\[
(a+b)^n = \sum_{k=0}^n \binom{n}{k} a^{n-k} b^k
\]

\textbf{Logarithm Laws:}
\begin{align*}
\log(xy) &= \log x + \log y\\
\log(x/y) &= \log x - \log y\\
\log(x^n) &= n \log x
\end{align*}

\section*{Trigonometry}

\textbf{Basic Identities:}
\begin{align*}
\sin^2\theta + \cos^2\theta &= 1\\
1 + \tan^2\theta &= \sec^2\theta\\
1 + \cot^2\theta &= \csc^2\theta
\end{align*}

\textbf{Angle Sum:}
\begin{align*}
\sin(\alpha \pm \beta) &= \sin\alpha\cos\beta \pm \cos\alpha\sin\beta\\
\cos(\alpha \pm \beta) &= \cos\alpha\cos\beta \mp \sin\alpha\sin\beta
\end{align*}

\textbf{Double Angle:}
\begin{align*}
\sin(2\theta) &= 2\sin\theta\cos\theta\\
\cos(2\theta) &= \cos^2\theta - \sin^2\theta
\end{align*}

\section*{Calculus}

\textbf{Derivatives:}
\begin{align*}
\frac{d}{dx}x^n &= nx^{n-1}\\
\frac{d}{dx}e^x &= e^x\\
\frac{d}{dx}\ln x &= \frac{1}{x}\\
\frac{d}{dx}\sin x &= \cos x\\
\frac{d}{dx}\cos x &= -\sin x
\end{align*}

\textbf{Product Rule:}
\[
(fg)' = f'g + fg'
\]

\textbf{Quotient Rule:}
\[
\left(\frac{f}{g}\right)' = \frac{f'g - fg'}{g^2}
\]

\textbf{Chain Rule:}
\[
\frac{d}{dx}f(g(x)) = f'(g(x)) \cdot g'(x)
\]

\textbf{Integration:}
\begin{align*}
\int x^n dx &= \frac{x^{n+1}}{n+1} + C\\
\int e^x dx &= e^x + C\\
\int \frac{1}{x} dx &= \ln|x| + C\\
\int \sin x dx &= -\cos x + C\\
\int \cos x dx &= \sin x + C
\end{align*}

\textbf{Integration by Parts:}
\[
\int u\, dv = uv - \int v\, du
\]

\section*{Series}

\textbf{Geometric Series:}
\[
\sum_{n=0}^{\infty} ar^n = \frac{a}{1-r}, \quad |r| < 1
\]

\textbf{Taylor Series:}
\[
f(x) = \sum_{n=0}^{\infty} \frac{f^{(n)}(a)}{n!}(x-a)^n
\]

\textbf{Common Series:}
\begin{align*}
e^x &= \sum_{n=0}^{\infty} \frac{x^n}{n!}\\
\sin x &= \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n+1}}{(2n+1)!}\\
\cos x &= \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n}}{(2n)!}
\end{align*}

\section*{Linear Algebra}

\textbf{Matrix Multiplication:}\\
$(AB)_{ij} = \sum_k A_{ik}B_{kj}$

\textbf{Determinant (2×2):}
\[
\det\begin{pmatrix} a & b \\ c & d \end{pmatrix} = ad - bc
\]

\textbf{Inverse (2×2):}
\[
A^{-1} = \frac{1}{\det A}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}
\]

\section*{Probability}

\textbf{Conditional Probability:}
\[
P(A|B) = \frac{P(A \cap B)}{P(B)}
\]

\textbf{Bayes' Theorem:}
\[
P(A|B) = \frac{P(B|A)P(A)}{P(B)}
\]

\textbf{Expected Value:}
\[
E[X] = \sum_i x_i P(X = x_i)
\]

\end{multicols}

\end{document}`,
  },
  {
    id: 31,
    title: "Lecture Notes",
    description: "Clean academic lecture notes template",
    slug: "lecture-notes",
    previewUrl: "/templates/lecture-notes.pdf",
    category: "Education",
    code: String.raw`\documentclass[11pt]{article}
\usepackage[margin=1in]{geometry}
\usepackage{amsmath,amssymb,amsthm}
\usepackage{fancyhdr}
\usepackage{graphicx}

\pagestyle{fancy}
\fancyhf{}
\lhead{Course Code}
\chead{Lecture Notes}
\rhead{\today}
\cfoot{\thepage}

\theoremstyle{definition}
\newtheorem{definition}{Definition}[section]
\newtheorem{theorem}{Theorem}[section]
\newtheorem{lemma}[theorem]{Lemma}
\newtheorem{example}{Example}[section]

\title{Lecture X: Topic Name}
\author{Instructor: Professor Name}
\date{Date}

\begin{document}
\maketitle

\section{Overview}

In this lecture, we will cover [main topics]. The key learning objectives are:
\begin{itemize}
\item Objective 1
\item Objective 2
\item Objective 3
\end{itemize}

\section{Introduction}

The field of [subject] has evolved significantly. We begin by reviewing fundamental concepts.

\begin{definition}
A [concept] is defined as...
\end{definition}

\begin{example}
Consider the case where...
\end{example}

\section{Main Content}

\subsection{First Topic}

The relationship between [concept A] and [concept B] can be expressed as:
\[
f(x) = \int_0^x g(t) dt
\]

\begin{theorem}
Under the conditions [conditions], we have [result].
\end{theorem}

\begin{proof}
To prove this, we first observe that...
\end{proof}

\subsection{Second Topic}

Building on the previous section, we now examine...

\section{Applications}

These concepts have important applications in:
\begin{enumerate}
\item Application 1
\item Application 2
\item Application 3
\end{enumerate}

\section{Summary}

Key takeaways from today's lecture:
\begin{itemize}
\item Point 1
\item Point 2
\item Point 3
\end{itemize}

\section{Further Reading}

\begin{itemize}
\item Textbook Chapter X
\item Research paper by Author (Year)
\end{itemize}

\end{document}`,
  },
  {
    id: 32,
    title: "Quiz Template",
    description: "Short quiz or test template",
    slug: "quiz-template",
    previewUrl: "/templates/quiz-template.pdf",
    category: "Education",
    seoTitle: "Quiz LaTeX Template | Free Download & Preview",
    code: String.raw`\documentclass[12pt]{article}
\usepackage[margin=1in]{geometry}
\usepackage{amsmath}
\usepackage{enumitem}

\begin{document}

\begin{center}
{\Large \textbf{Quiz - Topic Name}}\\[0.2cm]
{\large Course Name}\\[0.5cm]
\end{center}

\noindent
\textbf{Name:} \underline{\hspace{8cm}}\\[0.3cm]
\textbf{Date:} \underline{\hspace{8cm}}\\[0.5cm]

\noindent
\textbf{Instructions:} Answer all questions. Show your work for full credit. Time limit: 20 minutes.

\vspace{0.5cm}

\begin{enumerate}[leftmargin=*]

\item \textbf{(5 points)} Multiple Choice: What is $2 + 2$?
\begin{enumerate}[label=(\alph*)]
\item 3
\item 4
\item 5
\item 6
\end{enumerate}

\vspace{1cm}

\item \textbf{(10 points)} True or False: The derivative of $x^2$ is $2x$.

\vspace{2cm}

\item \textbf{(15 points)} Short Answer: Solve for $x$:
\[
3x + 7 = 22
\]

\vspace{3cm}

\item \textbf{(20 points)} Show your work: Evaluate the integral:
\[
\int_0^1 2x dx
\]

\vspace{4cm}

\item \textbf{(10 points)} Explain in one sentence: What is the Pythagorean theorem?

\vspace{2cm}

\end{enumerate}

\end{document}`,
  },
  {
    id: 33,
    title: "Formula Sheet",
    description: "Reference sheet for important formulas",
    slug: "formula-sheet",
    previewUrl: "/templates/formula-sheet.pdf",
    category: "Math",
    code: String.raw`\documentclass[11pt]{article}
\usepackage[margin=0.5in]{geometry}
\usepackage{amsmath,amssymb}
\usepackage{multicol}

\setlength{\parindent}{0pt}

\begin{document}

\begin{center}
{\Large \textbf{Formula Sheet}}\\[0.2cm]
{\large Course Name - Exam}
\end{center}

\vspace{0.3cm}

\begin{multicols}{3}

\section*{Calculus}

\textbf{Derivatives:}
\begin{align*}
\frac{d}{dx}[x^n] &= nx^{n-1}\\
\frac{d}{dx}[e^x] &= e^x\\
\frac{d}{dx}[\ln x] &= \frac{1}{x}\\
\frac{d}{dx}[\sin x] &= \cos x\\
\frac{d}{dx}[\cos x] &= -\sin x\\
\frac{d}{dx}[\tan x] &= \sec^2 x
\end{align*}

\textbf{Rules:}
\begin{align*}
(f \pm g)' &= f' \pm g'\\
(fg)' &= f'g + fg'\\
\left(\frac{f}{g}\right)' &= \frac{f'g - fg'}{g^2}\\
\frac{d}{dx}[f(g(x))] &= f'(g(x)) \cdot g'(x)
\end{align*}

\textbf{Integrals:}
\begin{align*}
\int x^n dx &= \frac{x^{n+1}}{n+1} + C, \, n \neq -1\\
\int e^x dx &= e^x + C\\
\int \frac{1}{x} dx &= \ln|x| + C\\
\int \sin x dx &= -\cos x + C\\
\int \cos x dx &= \sin x + C\\
\int \sec^2 x dx &= \tan x + C
\end{align*}

\textbf{Fundamental Theorem:}
\[
\int_a^b f(x) dx = F(b) - F(a)
\]

\section*{Trigonometry}

\textbf{Pythagorean Identity:}
\[
\sin^2\theta + \cos^2\theta = 1
\]

\textbf{Angle Sum Formulas:}
\begin{align*}
\sin(\alpha + \beta) &= \sin\alpha\cos\beta + \cos\alpha\sin\beta\\
\cos(\alpha + \beta) &= \cos\alpha\cos\beta - \sin\alpha\sin\beta
\end{align*}

\textbf{Double Angle Formulas:}
\begin{align*}
\sin(2\theta) &= 2\sin\theta\cos\theta\\
\cos(2\theta) &= \cos^2\theta - \sin^2\theta\\
&= 2\cos^2\theta - 1\\
&= 1 - 2\sin^2\theta
\end{align*}

\section*{Algebra}

\textbf{Quadratic Formula:}
\[
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
\]

\textbf{Exponent Rules:}
\begin{align*}
a^m \cdot a^n &= a^{m+n}\\
\frac{a^m}{a^n} &= a^{m-n}\\
(a^m)^n &= a^{mn}\\
(ab)^n &= a^n b^n
\end{align*}

\textbf{Logarithm Rules:}
\begin{align*}
\log(xy) &= \log x + \log y\\
\log(x/y) &= \log x - \log y\\
\log(x^n) &= n\log x\\
\log_a a &= 1
\end{align*}

\section*{Geometry}

\textbf{Area Formulas:}
\begin{align*}
\text{Circle:} \quad A &= \pi r^2\\
\text{Triangle:} \quad A &= \frac{1}{2}bh\\
\text{Rectangle:} \quad A &= lw
\end{align*}

\textbf{Volume Formulas:}
\begin{align*}
\text{Sphere:} \quad V &= \frac{4}{3}\pi r^3\\
\text{Cylinder:} \quad V &= \pi r^2 h\\
\text{Cone:} \quad V &= \frac{1}{3}\pi r^2 h
\end{align*}

\section*{Statistics}

\textbf{Mean:}
\[
\bar{x} = \frac{1}{n}\sum_{i=1}^n x_i
\]

\textbf{Variance:}
\[
s^2 = \frac{1}{n-1}\sum_{i=1}^n (x_i - \bar{x})^2
\]

\textbf{Standard Deviation:}
\[
s = \sqrt{s^2}
\]

\end{multicols}

\end{document}`,
  },
  {
    id: 34,
    title: "Project Report",
    description: "Professional project report with chapters and sections",
    slug: "project-report",
    previewUrl: "/templates/project-report.pdf",
    category: "Reports",
    code: String.raw`\documentclass[12pt]{report}
\usepackage[margin=1in]{geometry}
\usepackage{graphicx}
\usepackage{hyperref}
\usepackage{fancyhdr}

\pagestyle{fancy}
\fancyhf{}
\lhead{\leftmark}
\rhead{Page \thepage}
\renewcommand{\headrulewidth}{0.4pt}

\begin{document}

\begin{titlepage}
\begin{center}
\vspace*{2cm}

{\Huge \textbf{Project Title}}\\[1cm]

{\Large Project Report}\\[1.5cm]

{\large Submitted by}\\[0.5cm]
{\Large \textbf{Student Name}}\\[0.3cm]
{\large Student ID: 12345}\\[2cm]

{\large in partial fulfillment of the requirements for}\\[0.5cm]
{\Large Course Name}\\[2cm]

{\large Department Name\\
University Name}\\[1cm]

{\large \today}

\end{center}
\end{titlepage}

\tableofcontents

\chapter{Introduction}

\section{Background}
This project addresses the problem of [problem statement].

\section{Objectives}
The main objectives of this project are:
\begin{enumerate}
\item Objective 1
\item Objective 2
\item Objective 3
\end{enumerate}

\section{Scope}
The scope of this project includes [scope description].

\chapter{Literature Review}

\section{Related Work}
Previous research in this area has focused on [related work].

\section{Theoretical Framework}
The theoretical foundation of this project is based on [theory].

\chapter{Methodology}

\section{System Design}
The system architecture consists of [design description].

\section{Implementation}
We implemented the solution using [technologies and tools].

\chapter{Results and Analysis}

\section{Experimental Setup}
The experiments were conducted using [setup description].

\section{Results}
Our implementation achieved [results].

\chapter{Conclusion}

\section{Summary}
This project successfully [accomplishments].

\section{Future Work}
Future enhancements could include [future work].

\begin{thebibliography}{9}
\bibitem{ref1} Author, A. (2023). Title. \textit{Journal}, 1(1), 1-10.
\end{thebibliography}

\end{document}`,
  },
  {
    id: 35,
    title: "Article Template",
    description: "Scientific article with abstract and sections",
    slug: "article-template",
    previewUrl: "/templates/article-template.pdf",
    category: "Academic",
    seoTitle: "Article Template for LaTeX & Overleaf | Free Download",
    code: String.raw`\documentclass[11pt]{article}
\usepackage[margin=1in]{geometry}
\usepackage{amsmath,amssymb}
\usepackage{graphicx}
\usepackage{cite}
\usepackage{authblk}

\title{Article Title: A Study of [Topic]}
\author[1]{First Author}
\author[2]{Second Author}
\affil[1]{Department, Institution}
\affil[2]{Department, Institution}
\date{\today}

\begin{document}

\maketitle

\begin{abstract}
This article investigates [research question]. We present [methodology] and demonstrate [findings]. Our results show [conclusion] with implications for [field].
\end{abstract}

\textbf{Keywords:} keyword1, keyword2, keyword3, keyword4

\section{Introduction}

The study of [topic] has gained significant attention in recent years. This article addresses [research gap] by [contribution].

\section{Background}

\subsection{Historical Context}
Previous work in this area includes [background].

\subsection{Current State}
The current understanding of [topic] is characterized by [state].

\section{Methods}

\subsection{Data Collection}
We collected data using [methods].

\subsection{Analysis Approach}
Our analysis employed [techniques].

\section{Results}

\subsection{Main Findings}
The primary results indicate [findings].

\begin{figure}[h]
\centering
\caption{Results visualization}
\label{fig:results}
\end{figure}

\subsection{Statistical Analysis}
Statistical tests revealed [statistics].

\section{Discussion}

\subsection{Interpretation}
These findings suggest [interpretation].

\subsection{Limitations}
This study has several limitations including [limitations].

\section{Conclusion}

In conclusion, this work has demonstrated [conclusion]. Future research should explore [future directions].

\section*{Acknowledgments}
The authors thank [acknowledgments].

\bibliographystyle{plain}
\bibliography{references}

\end{document}`,
  },
  {
    id: 36,
    title: "Statement of Purpose",
    description: "Graduate school application statement template",
    slug: "statement-of-purpose",
    previewUrl: "/templates/statement-of-purpose.pdf",
    category: "Resume & CV",
    seoTitle: "Statement of Purpose LaTeX Template | Free Download",
    code: String.raw`\documentclass[11pt]{article}
\usepackage[margin=1in]{geometry}
\usepackage{setspace}
\onehalfspacing

\begin{document}

\begin{center}
{\Large \textbf{Statement of Purpose}}\\[0.3cm]
{\large Your Name}\\[0.2cm]
Application for Program Name\\
University Name
\end{center}

\vspace{0.5cm}

My passion for [field] began when [opening story or experience]. This experience shaped my academic trajectory and solidified my desire to pursue graduate studies in [field] at [University Name].

\section*{Academic Background}

I completed my Bachelor's degree in [Major] at [University] in [Year], where I developed a strong foundation in [subjects]. During my undergraduate years, I maintained a [GPA] GPA and was particularly drawn to courses in [relevant courses]. My senior thesis on [thesis topic] allowed me to explore [research area] and sparked my interest in [specific interest].

\section*{Research Experience}

My research experience includes [describe research experience]. Working with Professor [Name], I contributed to [project description]. This experience taught me [skills/lessons learned] and resulted in [outcomes such as publications, presentations].

Additionally, I worked as a research assistant in [lab/project] where I [responsibilities and accomplishments]. These experiences have prepared me to conduct independent research and contribute meaningfully to [field].

\section*{Professional Experience}

Beyond academia, I have gained valuable industry experience at [Company] as a [Position]. In this role, I [responsibilities and achievements]. This professional experience complemented my academic pursuits by [connection to academic goals].

\section*{Research Interests}

My primary research interests lie at the intersection of [topic A] and [topic B]. Specifically, I am fascinated by [specific research questions]. I am particularly interested in [Professor Name]'s work on [their research] and would be honored to contribute to ongoing projects in [lab/group name].

I envision my graduate research exploring [research direction]. My long-term goal is to [career goals].

\section*{Why [University Name]}

[University Name] is uniquely positioned to support my academic goals. The program's strength in [specific strengths] aligns perfectly with my interests. The opportunity to work with faculty members such as [Professor Names] whose research in [their work] directly relates to my interests would be invaluable.

Furthermore, [University]'s collaborative environment, resources such as [specific resources], and location in [location benefits] make it the ideal place for my graduate studies.

\section*{Conclusion}

I am confident that my academic background, research experience, and passion for [field] make me a strong candidate for the [Program] at [University]. I am eager to contribute to the intellectual community and advance the field through rigorous research and collaboration.

Thank you for considering my application.

\end{document}`,
  },
  {
    id: 37,
    title: "Literature Review",
    description: "Literature review template with a complete example: introduction and search strategy, thematic sections, study summary table, critique, gaps and references",
    slug: "literature-review",
    previewUrl: "/templates/literature-review.pdf",
    category: "Academic",
    seoTitle: "Literature Review Template & Example (LaTeX) | Free Download",
    seoDescription:
      "Free literature review template in LaTeX with a complete example: thematic sections, study summary table, critique, conclusion and author-year references.",
    code: String.raw`\documentclass[11pt]{article}
\usepackage[margin=1in]{geometry}
\usepackage{setspace}
\usepackage{booktabs}
\usepackage{array}
\usepackage[round]{natbib}
\usepackage[hidelinks]{hyperref}
\singlespacing  % switch to \onehalfspacing or \doublespacing if required

% ---- Title block: edit the title, author, course and date ----
\title{Active Learning in Undergraduate STEM Courses:\\
  A Literature Review of Achievement, Equity and Student Perception}
\author{Your Name \\[4pt]
  \normalsize Department of Education, University Name \\
  \normalsize \texttt{your.email@university.edu}}
\date{\today}

\begin{document}
\maketitle

\begin{abstract}
\noindent
This literature review synthesises seven studies of active learning in
undergraduate science, technology, engineering and mathematics (STEM)
courses published between 1998 and 2020. Three themes organise the
evidence: effects on achievement and failure rates, effects on
achievement gaps for underrepresented students, and the mismatch between
how much students learn and how much they feel they learn. Across
meta-analyses and course-level studies, active learning raises exam and
concept-inventory scores by roughly half a standard deviation, lowers
failure rates and narrows achievement gaps, but students can rate it
below a polished lecture. The review closes by identifying gaps in dosage,
long-term retention and replication beyond physics and biology.
\end{abstract}

\section{Introduction}
Lecturing has been the default mode of undergraduate STEM instruction for
more than a century, yet a growing body of research argues that students
learn more when they spend class time solving problems, answering
conceptual questions and discussing their reasoning with peers
\citep{prince2004,freeman2014}. This literature review examines what that
research has established, for whom the benefits hold, and why students do
not always recognise them. The scope is limited to undergraduate STEM
courses in which an active-learning format was compared with
lecture-based instruction on a measured learning outcome.

Because this is a short illustrative review rather than a systematic one,
sources were selected purposively rather than screened from a database
search. The two largest meta-analyses in the area
\citep{freeman2014,theobald2020} served as anchors, and widely cited
primary studies and reviews were added around them. Sources were retained
if they (1) were published in a peer-reviewed journal, (2) concerned
undergraduate STEM courses, and (3) compared active learning with
lecture-based instruction on a measured outcome, either directly or by
synthesising such comparisons. Seven studies published between 1998 and
2020 were selected; a systematic review would also report the databases
searched, the exact search strings and the number of records screened at
each stage. Table~\ref{tab:studies} summarises them.

\section{Thematic Review}

\subsection{Achievement and failure rates}
The earliest large-scale evidence comes from \citet{hake1998}, who
collected pre- and post-test data from 62 introductory physics courses
with 6,542 students. Using the normalised gain $\langle g \rangle$ on the
Force Concept Inventory and the earlier Mechanics Diagnostic test, he
found that the 14 traditional courses averaged $\langle g \rangle = 0.23
\pm 0.04$ while the 48 courses that made substantial use of
interactive-engagement methods averaged $0.48 \pm 0.14$, almost two
standard deviations higher. \citet{prince2004} surveyed the wider research base
for engineering faculty and concluded that there was \textquotedblleft broad but
uneven support\textquotedblright{} for the core elements of active, collaborative,
cooperative and problem-based learning. The most comprehensive estimate
is the meta-analysis by \citet{freeman2014}, which pooled 225 studies
across STEM disciplines. Active learning raised examination and
concept-inventory scores by 0.47 standard deviations, and the mean
failure rate fell from 33.8\,\% under traditional lecturing to 21.8\,\%
under active learning, so students in lecture courses were about 1.5
times more likely to fail. The effect was present in every discipline
examined and was largest in classes of fifty or fewer students.

\subsection{Equity: who benefits most}
A second line of research asks whether active learning narrows the
achievement gaps that persist between well-represented and
underrepresented students. \citet{eddy2014} compared three terms of a
low-structure introductory biology course with three terms of a
moderate-structure version taught by the same instructor, which added
guided reading, graded preparatory homework and in-class activities. The
moderate-structure design raised exam performance for all students by
about 3\,\%, but Black students gained roughly twice as much, halving the
gap with white students, and first-generation students closed the gap
with continuing-generation peers. \citet{theobald2020} generalised this
result in a meta-analysis of student-level data from 15 studies of exam
scores (9,238 students) and 26 studies of passing rates (44,606
students): active learning narrowed achievement gaps by 33\,\% on exam
scores and by 45\,\% on passing rates. Only courses with high-intensity active learning,
in which students spent a large share of class time on active work,
narrowed the gaps, which led the authors to propose that gaps close only
when deliberate practice is combined with inclusive teaching.

\subsection{Student perception and implementation}
The third theme concerns how students experience active learning.
\citet{crouch2001} reported ten years of Peer Instruction in introductory
physics courses for non-majors at Harvard, documenting gains in both
conceptual reasoning and quantitative problem solving and describing
refinements such as replacing in-class reading quizzes with pre-class
written responses. \citet{deslauriers2019} then isolated the question of
perception with a randomised crossover experiment in which 149 students
in two offerings of a calculus-based introductory physics course were
taught one topic actively and another by lecture, with identical slides
and handouts. Students in the
active condition scored almost half a standard deviation higher on a
test of learning (standardised coefficient 0.46) but rated their own
learning more than half a standard deviation lower ($-0.56$). The authors
attribute the gap to the greater cognitive effort that active work
demands, which novices read as a sign that they are learning less, and
they recommend that instructors explain the method early in the term.

\begin{table}[htbp]
  \centering
  \caption{Studies included in the review.}
  \label{tab:studies}
  \small
  \begin{tabular}{>{\raggedright\arraybackslash}p{3.2cm}
                  >{\raggedright\arraybackslash}p{2.9cm}
                  >{\raggedright\arraybackslash}p{3.0cm}
                  >{\raggedright\arraybackslash}p{5.6cm}}
    \toprule
    Study & Design & Sample & Main finding \\
    \midrule
    Hake (1998) & Multi-course pre/post survey & 62 physics courses, 6,542 students &
      Interactive engagement roughly doubled the normalised gain
      (0.48 vs.\ 0.23). \\
    Crouch and Mazur (2001) & Ten-year course case study & Harvard introductory
      physics for non-majors & Peer Instruction improved conceptual reasoning
      and problem solving. \\
    Prince (2004) & Narrative review & Engineering education literature &
      Broad but uneven support for active, collaborative, cooperative and
      problem-based learning. \\
    Eddy and Hogan (2014) & Quasi-experiment, six terms & One introductory biology
      course, about 393 students per term & Moderate structure raised all
      scores and halved the Black--white gap. \\
    Freeman et al.\ (2014) & Meta-analysis & 225 studies across STEM &
      Scores up 0.47 SD; failure rate 21.8\,\% vs.\ 33.8\,\%. \\
    Deslauriers et al.\ (2019) & Randomised crossover & 149 physics students &
      Active sections learned more but felt they learned less. \\
    Theobald et al.\ (2020) & Meta-analysis of student-level data &
      15 studies (exams), 26 studies (pass rates) & Gaps narrowed by 33\,\% on
      exams and 45\,\% on passing rates. \\
    \bottomrule
  \end{tabular}
\end{table}

\section{Methodological Critique}
The strength of this literature lies in its convergence: a six-thousand-student
survey, two meta-analyses, a six-term course comparison and a randomised
experiment point in the same direction. Its weaknesses are also consistent.
First, most primary studies are quasi-experimental, comparing different
cohorts or sections rather than randomly assigned students, so differences
in instructor enthusiasm or student self-selection cannot be ruled out;
only \citet{deslauriers2019} randomised at the student level, and that
study covered two class meetings rather than a semester.
Second, \textquotedblleft active learning\textquotedblright{} is defined loosely. \citet{freeman2014}
accepted any format in which students did more than listen, whereas
\citet{theobald2020} found that only high-intensity formats narrowed
gaps, which suggests that pooled effect sizes hide large differences in
dosage. Third, outcome measures vary from concept inventories to course
grades; \citet{freeman2014} themselves note that effects are larger on
concept inventories than on course examinations, so the headline effect
size depends on what is counted as learning. Finally, the evidence is
concentrated in introductory physics and biology at research universities
in the United States, and several of the key studies share authors and
institutions.

\section{Gaps and Future Directions}
Three gaps follow from this critique. The first is dosage: \citet{theobald2020}
compared intensity only across studies, and no study in the set varies the
proportion of class time given to active work within a course, so the
threshold at which benefits appear is unknown. The
second is retention: outcomes are measured at the end of a class or a
term, and there is little evidence on whether the gains persist into later
courses or into professional practice. The third is generalisation beyond
the dominant settings, including community colleges, mathematics and
engineering courses, and institutions outside North America. Future
research should combine student-level randomisation with semester-long
interventions, report the intensity of active learning explicitly, and
follow students across subsequent courses.

\section{Conclusion}
This literature review set out to establish what is known about active
learning in undergraduate STEM courses, for whom it works and how students
perceive it. The evidence reviewed supports three claims. Active learning
improves achievement and lowers failure rates relative to lecturing, with
an effect of about half a standard deviation that holds across
disciplines \citep{hake1998,freeman2014}. Its benefits are largest for
students from underrepresented groups, but only when the active component
is substantial and the classroom is deliberately inclusive
\citep{eddy2014,theobald2020}. And students systematically underestimate
how much they learn from it, which means that course evaluations are an
unreliable guide to effectiveness \citep{deslauriers2019}. The main
limitations of the literature are its reliance on quasi-experimental
designs, loose definitions of the intervention and short follow-up
periods. Research that measures dosage, tracks retention and extends the
evidence to new settings would turn a strong general finding into
practical guidance about how much active learning is enough.

\begin{thebibliography}{9}
  \bibitem[Crouch and Mazur(2001)]{crouch2001}
    Crouch, C.~H., and Mazur, E. (2001). Peer Instruction: Ten years of
    experience and results. \emph{American Journal of Physics}, 69(9),
    970--977.
  \bibitem[Deslauriers et al.(2019)]{deslauriers2019}
    Deslauriers, L., McCarty, L.~S., Miller, K., Callaghan, K., and Kestin, G.
    (2019). Measuring actual learning versus feeling of learning in response
    to being actively engaged in the classroom. \emph{Proceedings of the
    National Academy of Sciences}, 116(39), 19251--19257.
  \bibitem[Eddy and Hogan(2014)]{eddy2014}
    Eddy, S.~L., and Hogan, K.~A. (2014). Getting under the hood: How and for
    whom does increasing course structure work? \emph{CBE---Life Sciences
    Education}, 13(3), 453--468.
  \bibitem[Freeman et al.(2014)]{freeman2014}
    Freeman, S., Eddy, S.~L., McDonough, M., Smith, M.~K., Okoroafor, N.,
    Jordt, H., and Wenderoth, M.~P. (2014). Active learning increases student
    performance in science, engineering, and mathematics. \emph{Proceedings
    of the National Academy of Sciences}, 111(23), 8410--8415.
  \bibitem[Hake(1998)]{hake1998}
    Hake, R.~R. (1998). Interactive-engagement versus traditional methods: A
    six-thousand-student survey of mechanics test data for introductory
    physics courses. \emph{American Journal of Physics}, 66(1), 64--74.
  \bibitem[Prince(2004)]{prince2004}
    Prince, M. (2004). Does active learning work? A review of the research.
    \emph{Journal of Engineering Education}, 93(3), 223--231.
  \bibitem[Theobald et al.(2020)]{theobald2020}
    Theobald, E.~J., Hill, M.~J., Tran, E., et al. (2020). Active learning
    narrows achievement gaps for underrepresented students in undergraduate
    science, technology, engineering, and math. \emph{Proceedings of the
    National Academy of Sciences}, 117(12), 6476--6483.
\end{thebibliography}

\end{document}`,
  },
  {
    id: 38,
    title: "Meeting Minutes",
    description: "Meeting minutes template with a complete example: header block, attendees and apologies, numbered agenda, decisions, action items table and approval line",
    slug: "meeting-minutes",
    previewUrl: "/templates/meeting-minutes.pdf",
    category: "Business",
    seoTitle: "Meeting Minutes Template & Example (LaTeX) | Free Download",
    seoDescription:
      "Free meeting minutes template in LaTeX with a complete example: attendees, agenda, discussion, decisions and an action items table with owners and due dates.",
    code: String.raw`\documentclass[11pt]{article}
\usepackage[margin=0.9in]{geometry}
\usepackage{booktabs}
\usepackage{array}
\usepackage{enumitem}
\usepackage{xcolor}
\usepackage[hidelinks]{hyperref}

\definecolor{accent}{RGB}{31,78,121}
\setlength{\parindent}{0pt}
\setlength{\parskip}{4pt}
\pagestyle{plain}

% ---- One agenda item: \agendaitem{number}{title}{presenter} ----
\newcommand{\agendaitem}[3]{%
  \par\vspace{8pt}%
  {\large\bfseries\color{accent}#1.\quad #2}\hfill{\small\itshape Presented by #3}\par
  \vspace{2pt}}
% ---- Labelled lines inside an item ----
\newcommand{\discussion}{\textbf{Discussion.}~}
\newcommand{\decision}[1]{\par\textbf{Decision:}~#1\par}
\newcommand{\action}[3]{\par\textbf{Action:}~#1 \hfill\textit{Owner: #2; due #3}\par}

\begin{document}

% ================= Header block =================
{\small\color{accent}\textsc{Northwind Software Ltd}}\\[2pt]
{\LARGE\bfseries Product Council --- Weekly Sync}\\[2pt]
{\large Minutes of meeting}

\vspace{6pt}
\begin{tabular}{@{}>{\bfseries}l l@{\hspace{2.5em}}>{\bfseries}l l@{}}
Date:     & Tuesday 13 October 2026 & Chair:        & Priya Raman (VP Product) \\
Time:     & 10:00--11:00 (BST)      & Minute-taker: & Tom Okafor \\
Location: & Room 4B and video call  & Quorum:       & Yes \\
\end{tabular}

\vspace{4pt}
{\color{accent}\rule{\textwidth}{0.8pt}}

% ================= Attendance and agenda (side by side) =================
\noindent
\begin{minipage}[t]{0.56\textwidth}
\section*{Attendees and apologies}
\small
\begin{tabular}{@{}l l l@{}}
\toprule
\textbf{Name} & \textbf{Role} & \textbf{Attendance} \\
\midrule
Priya Raman   & VP Product (Chair)       & Present \\
Tom Okafor    & Product Ops (Minutes)    & Present \\
Lena Fischer  & Eng.\ Manager, Platform  & Present \\
Marcus Hall   & Head of Design           & Present \\
Aisha Bello   & Customer Success Lead    & Remote \\
Daniel Kim    & Finance Partner          & Item 4 only \\
Sofia Duarte  & Head of Marketing        & Apologies \\
\bottomrule
\end{tabular}
\end{minipage}\hfill
\begin{minipage}[t]{0.40\textwidth}
\section*{Agenda}
\small
\begin{enumerate}[label=\arabic*., leftmargin=*, itemsep=1pt, topsep=2pt]
  \item Approval of the minutes of 6 October and matters arising
  \item Release 4.2 readiness (go/no-go)
  \item Customer feedback: onboarding drop-off
  \item Q4 roadmap budget request
  \item Any other business
\end{enumerate}
\end{minipage}

% ================= Items =================
\section*{Minutes}

\agendaitem{1}{Approval of previous minutes}{Priya Raman}
\discussion The minutes of 6 October were circulated on 7 October. Lena noted that
the date for the API deprecation notice should read 1 December, not 1 November.
All actions from the previous meeting are closed except A-07 (pricing page
copy), which is carried forward below.
\decision{Minutes approved with the one correction above.}

\agendaitem{2}{Release 4.2 readiness}{Lena Fischer}
\discussion Feature freeze was reached on 9 October. Two blocking defects remain:
a sync conflict on shared workspaces (fix in review) and a crash on export with
more than 500 rows (root cause found, fix due Thursday). Regression testing is
92\% complete. Marcus confirmed the new settings screens have passed the
accessibility review. Aisha asked for the release notes 48 hours before launch so
the support team can prepare.
\decision{Conditional \emph{go} for Tuesday 20 October, provided both blocking
defects are closed and verified by Friday 16 October. If not, the release moves to
27 October.}
\action{Close and verify both blocking defects}{Lena Fischer}{16 Oct}
\action{Share draft release notes with Customer Success}{Tom Okafor}{16 Oct}

\agendaitem{3}{Onboarding drop-off}{Aisha Bello}
\discussion Analytics show that 38\% of new trial accounts leave during step 3 of
onboarding (connecting a data source). Support tickets point to unclear error
messages when credentials are wrong. Marcus proposed a \textquotedblleft skip for now\textquotedblright{} option
with sample data; Lena warned this needs a separate empty-state design for
dashboards. The council agreed the problem is worth fixing this quarter.
\decision{Design to prototype the sample-data option and test it with five trial
users before any engineering work is scheduled.}
\action{Prototype and test the sample-data onboarding path}{Marcus Hall}{30 Oct}
\action{Rewrite the step-3 credential error messages}{Lena Fischer}{23 Oct}

\agendaitem{4}{Q4 roadmap budget request}{Priya Raman}
\discussion Priya requested funding for one additional contract front-end engineer
for ten weeks to deliver the reporting module by the end of Q4. Daniel confirmed the request
fits within the unallocated Q4 product budget but asked for a written estimate
with milestones before sign-off.
\decision{Approved in principle, subject to Finance receiving the estimate.}
\action{Send estimate and milestones to Finance}{Priya Raman}{19 Oct}

\agendaitem{5}{Any other business}{Chair}
Sofia (absent) had asked by email for a decision on the pricing page copy (A-07).
Deferred to next week because Sofia was not present to discuss it.

% ================= Action items =================
\section*{Action items}
\begin{tabular}{@{}l >{\raggedright\arraybackslash}p{3.3in} l l l@{}}
\toprule
\textbf{ID} & \textbf{Action} & \textbf{Owner} & \textbf{Due} & \textbf{Status} \\
\midrule
A-07 & Final pricing page copy for review            & Sofia Duarte & 20 Oct & Carried forward \\
A-11 & Close and verify Release 4.2 blocking defects & Lena Fischer & 16 Oct & Open \\
A-12 & Share draft release notes with Customer Success & Tom Okafor & 16 Oct & Open \\
A-13 & Prototype and test sample-data onboarding     & Marcus Hall  & 30 Oct & Open \\
A-14 & Rewrite step-3 credential error messages      & Lena Fischer & 23 Oct & Open \\
A-15 & Send reporting module estimate to Finance     & Priya Raman  & 19 Oct & Open \\
\bottomrule
\end{tabular}

% ================= Next meeting and approval =================
\section*{Next meeting}
Tuesday 20 October 2026, 10:00--11:00, Room 4B and video call. Standing items plus
the Release 4.2 launch review and the pricing page copy (A-07). Agenda items to
Tom Okafor by Monday 19 October, 12:00.

\vspace{18pt}
\begin{tabular}{@{}p{0.45\textwidth}@{\hspace{0.08\textwidth}}p{0.45\textwidth}@{}}
\rule{\linewidth}{0.4pt} & \rule{\linewidth}{0.4pt} \\
Minutes recorded by: Tom Okafor & Approved by: Priya Raman, Chair \\
Date circulated: 14 October 2026 & Date approved: \\
\end{tabular}

\end{document}`,
  },
  {
    id: 39,
    title: "Certificate",
    description: "Award or completion certificate template",
    slug: "certificate",
    previewUrl: "/templates/certificate.pdf",
    category: "Business",
    code: String.raw`\documentclass[landscape]{article}
\usepackage[margin=0.5in]{geometry}
\usepackage{graphicx}
\usepackage{xcolor}

\definecolor{certgold}{RGB}{218,165,32}
\definecolor{certblue}{RGB}{0,51,102}

\pagestyle{empty}

\begin{document}

\begin{center}

\vspace*{1.5cm}

% Decorative border
{\color{certgold}\rule{\linewidth}{3pt}}\\[0.2cm]
{\color{certblue}\rule{\linewidth}{1pt}}

\vspace{1cm}

{\Huge \textsc{Certificate of Achievement}}

\vspace{0.5cm}

{\color{certgold}\rule{10cm}{2pt}}

\vspace{1cm}

{\Large \textit{This is to certify that}}

\vspace{0.5cm}

{\Huge \textbf{[Recipient Name]}}

\vspace{0.5cm}

{\Large \textit{has successfully completed}}

\vspace{0.5cm}

{\LARGE \textbf{[Course/Program Name]}}

\vspace{0.3cm}

{\large with distinction}

\vspace{1cm}

{\large Awarded on: \textbf{[Date]}}

\vspace{1.5cm}

\begin{minipage}{0.4\textwidth}
\centering
\rule{6cm}{0.5pt}\\
{\small Instructor Name}\\
{\small \textit{Title}}
\end{minipage}
\hfill
\begin{minipage}{0.4\textwidth}
\centering
\rule{6cm}{0.5pt}\\
{\small Director Name}\\
{\small \textit{Title}}
\end{minipage}

\vspace{0.5cm}

{\color{certblue}\rule{\linewidth}{1pt}}\\[0.1cm]
{\color{certgold}\rule{\linewidth}{3pt}}

\vspace{0.5cm}

{\small \textit{[Organization Name] | [Website] | [Date]}}

\end{center}

\end{document}`,
  },
  {
    id: 40,
    title: "Invoice",
    description: "Professional invoice for services or products",
    slug: "invoice",
    previewUrl: "/templates/invoice.pdf",
    category: "Business",
    code: String.raw`\documentclass[11pt]{article}
\usepackage[margin=0.75in]{geometry}
\usepackage{graphicx}
\usepackage{booktabs}
\usepackage{xcolor}

\definecolor{headerblue}{RGB}{0,71,171}

\pagestyle{empty}

\begin{document}

\noindent
\begin{minipage}[t]{0.5\textwidth}
{\Large \textbf{INVOICE}}\\[0.3cm]
{\color{headerblue}\rule{5cm}{2pt}}
\end{minipage}%
\begin{minipage}[t]{0.5\textwidth}
\raggedleft
{\large \textbf{Your Company Name}}\\
123 Business Street\\
City, State 12345\\
Phone: (555) 123-4567\\
Email: info@company.com
\end{minipage}

\vspace{1cm}

\noindent
\begin{minipage}[t]{0.5\textwidth}
\textbf{Bill To:}\\
Client Name\\
Company Name\\
456 Client Avenue\\
City, State 67890
\end{minipage}%
\begin{minipage}[t]{0.5\textwidth}
\raggedleft
\begin{tabular}{rl}
\textbf{Invoice \#:} & INV-2025-001 \\
\textbf{Date:} & January 15, 2025 \\
\textbf{Due Date:} & February 14, 2025 \\
\textbf{Terms:} & Net 30 \\
\end{tabular}
\end{minipage}

\vspace{1cm}

\begin{center}
\begin{tabular}{p{6cm}ccc}
\toprule
\textbf{Description} & \textbf{Quantity} & \textbf{Rate} & \textbf{Amount} \\
\midrule
Consulting Services - January & 40 hrs & \$150.00 & \$6,000.00 \\
Project Development & 1 & \$2,500.00 & \$2,500.00 \\
Research and Analysis & 20 hrs & \$125.00 & \$2,500.00 \\
\\
\midrule
& & \textbf{Subtotal:} & \$11,000.00 \\
& & \textbf{Tax (8\%):} & \$880.00 \\
\midrule
& & \textbf{Total Due:} & \textbf{\$11,880.00} \\
\bottomrule
\end{tabular}
\end{center}

\vspace{1cm}

\noindent
\textbf{Payment Information:}

\begin{tabular}{ll}
Bank Name: & ABC Bank \\
Account Number: & 1234567890 \\
Routing Number: & 987654321 \\
SWIFT Code: & ABCDEFGH \\
\end{tabular}

\vspace{0.5cm}

\noindent
\textbf{Notes:}
\begin{itemize}
\item Payment is due within 30 days of invoice date
\item Please include invoice number with payment
\item Late payments subject to 1.5\% monthly interest charge
\end{itemize}

\vspace{1cm}

\begin{center}
\textit{Thank you for your business!}\\[0.3cm]
{\color{headerblue}\rule{10cm}{1pt}}
\end{center}

\end{document}`,
  },
  {
    id: 41,
    title: "Grant Proposal",
    description: "Research grant proposal template",
    slug: "grant-proposal",
    previewUrl: "/templates/grant-proposal.pdf",
    category: "Academic",
    code: String.raw`\documentclass[12pt]{article}
\usepackage[margin=1in]{geometry}
\usepackage{amsmath}
\usepackage{graphicx}
\usepackage{natbib}

\title{Grant Proposal:\\
Project Title}
\author{Principal Investigator: Your Name\\
Co-Investigators: Names\\
Department of Department Name\\
University Name}
\date{\today}

\begin{document}

\maketitle

\section{Project Summary}

This proposal requests \$[amount] over [duration] to investigate [research question]. The project will [brief description of what will be done] and is expected to [impact].

\textbf{Keywords:} keyword1, keyword2, keyword3

\section{Background and Significance}

\subsection{Context}

The problem of [problem] represents a significant challenge in [field]. Current approaches are limited by [limitations].

\subsection{Significance}

This research is significant because:
\begin{enumerate}
\item It addresses [importance 1]
\item It will contribute [importance 2]
\item It has potential to [importance 3]
\end{enumerate}

\section{Specific Aims}

\textbf{Aim 1:} [Title of Aim 1]

We will [what you will do]. Expected outcome: [outcome].

\textbf{Aim 2:} [Title of Aim 2]

We will [what you will do]. Expected outcome: [outcome].

\textbf{Aim 3:} [Title of Aim 3]

We will [what you will do]. Expected outcome: [outcome].

\section{Research Design and Methods}

\subsection{Overall Approach}

Our approach integrates [methods] to address [research question].

\subsection{Aim 1 Methods}

We will employ [specific methods]. Data will be collected through [procedures].

\textbf{Analysis Plan:} We will analyze data using [statistical methods].

\subsection{Aim 2 Methods}

[Detailed methodology for second aim]

\subsection{Aim 3 Methods}

[Detailed methodology for third aim]

\subsection{Anticipated Challenges}

Potential challenges include [challenges]. We will mitigate these by [mitigation strategies].

\section{Expected Outcomes and Impact}

\subsection{Expected Results}

This project will produce:
\begin{itemize}
\item [Deliverable 1]
\item [Deliverable 2]
\item [Deliverable 3]
\end{itemize}

\subsection{Broader Impact}

The findings will impact [field] by [impact description]. Potential applications include [applications].

\section{Timeline}

\begin{center}
\begin{tabular}{|l|l|}
\hline
\textbf{Period} & \textbf{Activities} \\
\hline
Year 1, Q1-Q2 & Literature review, preliminary studies \\
\hline
Year 1, Q3-Q4 & Aim 1 experiments and data collection \\
\hline
Year 2, Q1-Q2 & Aim 2 experiments and analysis \\
\hline
Year 2, Q3-Q4 & Aim 3 and manuscript preparation \\
\hline
\end{tabular}
\end{center}

\section{Budget}

\subsection{Budget Summary}

\begin{tabular}{lr}
\textbf{Category} & \textbf{Amount} \\
\hline
Personnel & \$[amount] \\
Equipment & \$[amount] \\
Supplies & \$[amount] \\
Travel & \$[amount] \\
Other & \$[amount] \\
\hline
\textbf{Total Direct Costs} & \$[amount] \\
Indirect Costs (XX\%) & \$[amount] \\
\hline
\textbf{Total} & \$[amount] \\
\end{tabular}

\subsection{Budget Justification}

\textbf{Personnel:} [Justification for personnel costs]

\textbf{Equipment:} [Justification for equipment]

\textbf{Supplies:} [Justification for supplies]

\section{Qualifications}

The PI has extensive experience in [area] with [number] publications and \$[amount] in prior funding. The research team includes experts in [areas].

\bibliographystyle{plain}
\bibliography{references}

\end{document}`,
  },
  {
    id: 42,
    title: "Letter of Recommendation",
    description: "Professional recommendation letter template",
    slug: "letter-of-recommendation",
    previewUrl: "/templates/letter-of-recommendation.pdf",
    category: "Letters",
    seoTitle: "Letter of Recommendation Template (LaTeX) | Free Download",
    seoDescription:
      "Free letter of recommendation template in LaTeX for professors, advisors and managers, with ready-to-fill academic, research and character sections.",
    code: String.raw`\documentclass[11pt]{letter}
\usepackage[margin=1in]{geometry}
\usepackage{hyperref}

\signature{Professor Name\\Title\\Department}
\address{Department Name\\University Name\\Address\\City, State ZIP\\Email: professor@university.edu}

\begin{document}

\begin{letter}{Admissions Committee\\Graduate Program Name\\University Name\\Address\\City, State ZIP}

\opening{Dear Members of the Admissions Committee,}

I am writing to enthusiastically recommend Student Name for admission to your Program Name at University Name. I have known Student Name for duration in my capacity as their professor/advisor/supervisor at Institution, and I can state with confidence that he/she/they is one of the most outstanding students I have encountered in my X years of teaching.

\textbf{Academic Excellence}

Student Name was a student in my Course Name course during semester/year, where he/she/they consistently demonstrated exceptional intellectual curiosity and analytical abilities. His/Her/Their performance in the class was exemplary, earning grade/recognition. What particularly impressed me was specific example of academic achievement or insight.

Beyond raw academic talent, Student Name possesses the rare ability to specific strength. For example, concrete example demonstrating this strength.

\textbf{Research Capabilities}

I had the privilege of supervising Student Name's research on topic. His/Her/Their work demonstrated qualities such as methodological rigor, creativity, and independence. The resulting thesis/paper/project made significant contributions to field/area, and outcome: published, presented, etc.

Student Name's research skills include specific skills. He/She/They showed particular aptitude for specific research methods or approaches.

\textbf{Personal Qualities}

Beyond academic credentials, Student Name is mature, responsible, and collaborative. He/She/They worked effectively with peers, demonstrated leadership in context, and showed commitment to relevant activities or values.

Specific examples of these qualities include concrete examples.

\textbf{Recommendation}

In summary, I give Student Name my highest recommendation without reservation. He/She/They has the intellectual capability, research skills, work ethic, and personal qualities to excel in your program and make significant contributions to field.

I am confident that Student Name will be an outstanding addition to your program. If you require any additional information, please do not hesitate to contact me at email or phone.

\closing{Sincerely,}

\end{letter}

\end{document}`,
  },
  {
    id: 43,
    title: "Motivation Letter",
    description: "Academic or professional motivation letter template",
    slug: "motivation-letter",
    previewUrl: "/templates/motivation-letter.pdf",
    category: "Resume & CV",
    code: String.raw`\documentclass[11pt]{letter}
\usepackage[margin=1in]{geometry}

\signature{Your Name}
\address{Your Address\\City, State ZIP\\Email: your.email@example.com\\Phone: +1 (555) 123-4567}

\begin{document}

\begin{letter}{Admissions Committee\\Program Name\\University Name\\Address\\City, Country}

\opening{Dear Members of the Selection Committee,}

I am writing to express my strong interest in the Program Name at University Name. With my background in field and passion for specific interest, I am confident that this program aligns perfectly with my academic and professional goals.

\textbf{Academic Background and Motivation}

My interest in field began when/how. During my undergraduate studies in major at university, I developed a strong foundation in relevant areas. I was particularly drawn to specific aspect and achieved relevant accomplishments.

What motivates me to pursue graduate studies is specific motivation. I am fascinated by research area/topic and believe that University Name's program offers the ideal environment to explore these interests.

\textbf{Relevant Experience}

My experience includes relevant experience 1, where I accomplishments and learnings. This opportunity allowed me to skills developed.

Additionally, I have relevant experience 2, which involved description. Through this work, I gained expertise in specific skills/knowledge and developed qualities.

These experiences have prepared me to contribute meaningfully to program/research area and have confirmed my commitment to career goal/field.

\textbf{Why This Program}

I am particularly attracted to University Name because of specific reasons: faculty, research opportunities, facilities, location, etc. The opportunity to work with Professor Name on their research would be invaluable to my development.

Furthermore, Program Name's emphasis on program features aligns with my goal to career objective. The program's specific resources or opportunities would enable me to how you would benefit.

\textbf{Future Goals}

My long-term goal is to career objective. I envision myself future plans. I believe that Program Name at University Name is the ideal stepping stone toward achieving these goals because reasons.

\textbf{Conclusion}

I am highly motivated, dedicated, and prepared to contribute to the academic community at University Name. I am excited about the prospect of joining Program Name and am confident that I would be a valuable addition to your program.

Thank you for considering my application. I look forward to the opportunity to discuss my qualifications further.

\closing{Sincerely,}

\end{letter}

\end{document}`,
  },
  {
    id: 44,
    title: "Business Plan",
    description: "Professional business plan template",
    slug: "business-plan",
    previewUrl: "/templates/business-plan.pdf",
    category: "Business",
    code: String.raw`\documentclass[12pt]{report}
\usepackage[margin=1in]{geometry}
\usepackage{graphicx}
\usepackage{booktabs}
\usepackage{hyperref}
\usepackage{xcolor}

\definecolor{businessblue}{RGB}{0,71,171}

\begin{document}

\begin{titlepage}
\begin{center}
\vspace*{2cm}

{\Huge \textbf{Business Plan}}\\[0.5cm]
{\LARGE \color{businessblue} Company Name}\\[1.5cm]

{\large Prepared by}\\[0.3cm]
{\Large Founder Name}\\
{\large Title}\\[2cm]

{\large \today}\\[1cm]

\textbf{Confidential}

\end{center}
\end{titlepage}

\tableofcontents

\chapter{Executive Summary}

\section{Business Concept}
[Company Name] is a [type of business] focused on [mission/purpose]. We provide [products/services] to [target market].

\section{Key Success Factors}
\begin{itemize}
\item Factor 1: [Description]
\item Factor 2: [Description]
\item Factor 3: [Description]
\end{itemize}

\section{Financial Highlights}
\begin{itemize}
\item Projected Year 1 Revenue: \$[amount]
\item Break-even: Month [X]
\item Funding Required: \$[amount]
\end{itemize}

\chapter{Company Description}

\section{Company Overview}
[Company Name] was founded in [year] to address [problem/opportunity]. Our vision is to [vision statement].

\section{Mission Statement}
[Mission statement]

\section{Legal Structure}
[Company Name] is registered as a [LLC/Corporation/etc.] in [location].

\section{Location and Facilities}
Our headquarters are located at [address]. The facility includes [description].

\chapter{Products and Services}

\section{Product/Service Description}
We offer the following products and services:

\subsection{Product/Service 1}
[Description, features, benefits]

\subsection{Product/Service 2}
[Description, features, benefits]

\section{Competitive Advantage}
Our competitive advantages include:
\begin{itemize}
\item [Advantage 1]
\item [Advantage 2]
\item [Advantage 3]
\end{itemize}

\chapter{Market Analysis}

\section{Industry Overview}
The [industry] market is valued at \$[amount] and growing at [X]\% annually.

\section{Target Market}
Our target customers are [description]. This market segment represents [size/characteristics].

\section{Market Needs}
Key customer needs include:
\begin{enumerate}
\item [Need 1]
\item [Need 2]
\item [Need 3]
\end{enumerate}

\chapter{Competitive Analysis}

\section{Competitors}
\begin{center}
\begin{tabular}{|p{3cm}|p{4cm}|p{4cm}|}
\hline
\textbf{Competitor} & \textbf{Strengths} & \textbf{Weaknesses} \\
\hline
Competitor A & [Strengths] & [Weaknesses] \\
\hline
Competitor B & [Strengths] & [Weaknesses] \\
\hline
\end{tabular}
\end{center}

\chapter{Marketing Strategy}

\section{Marketing Objectives}
\begin{itemize}
\item Acquire [X] customers in Year 1
\item Achieve [X]\% market share by Year 3
\item Build brand awareness to [metric]
\end{itemize}

\section{Pricing Strategy}
[Pricing model and rationale]

\section{Distribution Channels}
[How products/services will reach customers]

\section{Promotion Strategy}
[Marketing and promotional activities]

\chapter{Operations Plan}

\section{Production/Service Delivery}
[How products will be produced or services delivered]

\section{Suppliers}
[Key suppliers and partnerships]

\section{Technology}
[Technology infrastructure and systems]

\chapter{Management Team}

\section{Organizational Structure}
[Description of organizational structure]

\section{Key Personnel}
\textbf{Name, Title}\\
Background and qualifications

\chapter{Financial Projections}

\section{Sales Forecast}
\begin{center}
\begin{tabular}{|l|r|r|r|}
\hline
\textbf{Year} & \textbf{Year 1} & \textbf{Year 2} & \textbf{Year 3} \\
\hline
Revenue & \$[amount] & \$[amount] & \$[amount] \\
\hline
\end{tabular}
\end{center}

\section{Funding Requirements}
We are seeking \$[amount] in funding to [purpose].

\section{Use of Funds}
\begin{itemize}
\item Product Development: \$[amount]
\item Marketing: \$[amount]
\item Operations: \$[amount]
\item Working Capital: \$[amount]
\end{itemize}

\chapter{Appendix}

\section{Supporting Documents}
[Additional documentation and exhibits]

\end{document}`,
  },
  {
    id: 45,
    title: "Business Report",
    description: "Corporate business report template",
    slug: "business-report",
    previewUrl: "/templates/business-report.pdf",
    category: "Business",
    code: String.raw`\documentclass[11pt]{report}
\usepackage[margin=1in]{geometry}
\usepackage{graphicx}
\usepackage{booktabs}
\usepackage{fancyhdr}
\usepackage{xcolor}

\definecolor{corpblue}{RGB}{0,51,102}

\pagestyle{fancy}
\fancyhf{}
\lhead{\color{corpblue}\textbf{Business Report}}
\rhead{\color{corpblue}\today}
\cfoot{\thepage}

\begin{document}

\begin{titlepage}
\begin{center}
\vspace*{2cm}

{\color{corpblue}\rule{\linewidth}{2pt}}\\[0.5cm]
{\Huge \textbf{Business Report}}\\[0.3cm]
{\Large Report Title}\\[0.3cm]
{\color{corpblue}\rule{\linewidth}{2pt}}\\[1.5cm]

{\large Prepared for}\\[0.3cm]
{\Large Company Name}\\[2cm]

{\large Prepared by}\\[0.3cm]
{\Large Author Name}\\
{\large Department/Team}\\[2cm]

{\large \today}

\end{center}
\end{titlepage}

\chapter*{Executive Summary}
\addcontentsline{toc}{chapter}{Executive Summary}

This report presents [brief overview of report content]. Key findings include [summary of main findings]. Based on this analysis, we recommend [primary recommendations].

\textbf{Key Findings:}
\begin{itemize}
\item Finding 1
\item Finding 2
\item Finding 3
\end{itemize}

\textbf{Recommendations:}
\begin{itemize}
\item Recommendation 1
\item Recommendation 2
\item Recommendation 3
\end{itemize}

\tableofcontents

\chapter{Introduction}

\section{Purpose}
The purpose of this report is to [objective].

\section{Scope}
This report covers [scope description] for the period of [time period].

\section{Methodology}
Data was collected through [methods]. Analysis included [analytical approaches].

\chapter{Background}

\section{Context}
[Relevant background information and context]

\section{Current Situation}
[Description of current state]

\chapter{Analysis}

\section{Findings}

\subsection{Finding 1: [Title]}
[Detailed description of finding]

\begin{table}[h]
\centering
\caption{Supporting Data}
\begin{tabular}{@{}lcc@{}}
\toprule
\textbf{Metric} & \textbf{Current} & \textbf{Target} \\
\midrule
Metric 1 & Value & Value \\
Metric 2 & Value & Value \\
Metric 3 & Value & Value \\
\bottomrule
\end{tabular}
\end{table}

\subsection{Finding 2: [Title]}
[Detailed description]

\subsection{Finding 3: [Title]}
[Detailed description]

\section{Implications}
The findings have the following implications:
\begin{enumerate}
\item Implication 1
\item Implication 2
\item Implication 3
\end{enumerate}

\chapter{Recommendations}

\section{Recommendation 1: [Title]}
\textbf{Description:} [What should be done]

\textbf{Rationale:} [Why this recommendation is being made]

\textbf{Implementation:} [How to implement]

\textbf{Timeline:} [Expected timeline]

\textbf{Resources Required:} [What is needed]

\section{Recommendation 2: [Title]}
[Same structure as above]

\section{Recommendation 3: [Title]}
[Same structure as above]

\chapter{Conclusion}

\section{Summary}
This report has examined [topic] and identified [key findings]. The analysis reveals [insights].

\section{Next Steps}
Immediate next steps include:
\begin{enumerate}
\item Action 1 - Timeline
\item Action 2 - Timeline
\item Action 3 - Timeline
\end{enumerate}

\chapter*{Appendices}
\addcontentsline{toc}{chapter}{Appendices}

\section*{Appendix A: Data Sources}
[List of data sources]

\section*{Appendix B: Detailed Calculations}
[Supporting calculations]

\end{document}`,
  },
  {
    id: 46,
    title: "Scientific Report",
    description: "Scientific research report template",
    slug: "scientific-report",
    previewUrl: "/templates/scientific-report.pdf",
    category: "Academic",
    code: String.raw`% Sample bibliography: written to references.bib only if that file does not
% exist yet. Upload your own references.bib and delete this block.
\begin{filecontents*}{references.bib}
@article{smith2021,
  author  = {Smith, Jane and Lee, Kim},
  title   = {Effects of temperature on enzyme activity},
  journal = {Journal of Example Studies},
  year    = {2021},
  volume  = {12},
  pages   = {34--56}
}
\end{filecontents*}
\documentclass[12pt]{report}
\usepackage[margin=1in]{geometry}
\usepackage{amsmath,amssymb}
\usepackage{graphicx}
\usepackage{cite}
\usepackage{abstract}

\begin{document}

\begin{titlepage}
\begin{center}
\vspace*{2cm}

{\Large \textbf{Scientific Report}}\\[1cm]
{\Huge \textbf{Report Title}}\\[1.5cm]

{\large Author Name$^1$, Co-Author Name$^2$}\\[0.5cm]
{\normalsize $^1$Department, Institution}\\
{\normalsize $^2$Department, Institution}\\[2cm]

{\large \today}

\end{center}
\end{titlepage}

\begin{abstract}
This report presents findings from research on [topic]. We investigated [research question] using [methodology]. Results indicate [main findings]. These findings have implications for [field/application].
\end{abstract}

\tableofcontents

\chapter{Introduction}

\section{Background}
The field of [topic] has seen significant advances in [context]. However, questions remain about [gap in knowledge].

\section{Objectives}
The objectives of this research were to:
\begin{enumerate}
\item Objective 1
\item Objective 2
\item Objective 3
\end{enumerate}

\section{Significance}
This research is significant because [importance].

\chapter{Literature Review}

\section{Theoretical Framework}
Previous work~\cite{smith2021} established that [background]. Recent studies have demonstrated [recent findings].

\section{Research Gap}
Despite these advances, [gap that this research addresses].

\chapter{Methodology}

\section{Experimental Design}
We employed a [type of study] design to investigate [question].

\section{Materials}
Materials included:
\begin{itemize}
\item Material 1
\item Material 2
\item Material 3
\end{itemize}

\section{Procedures}
\subsection{Data Collection}
Data was collected through [methods]. Measurements included [parameters].

\subsection{Data Analysis}
Statistical analysis was performed using [software/methods]. Significance was determined using [statistical tests] with $\alpha = 0.05$.

\section{Ethical Considerations}
This research was approved by [ethics board]. All participants provided [informed consent/ethical approval details].

\chapter{Results}

\section{Primary Findings}

\subsection{Result 1}
[Description of first major result]

\begin{figure}[h]
\centering
\caption{Results visualization}
\label{fig:results1}
\end{figure}

Statistical analysis revealed [statistical findings] ($p < 0.05$).

\subsection{Result 2}
[Description of second major result]

\subsection{Result 3}
[Description of third major result]

\section{Secondary Findings}
Additional observations included [secondary findings].

\chapter{Discussion}

\section{Interpretation of Results}
The findings support [interpretation]. This is consistent with [theory/previous work].

\subsection{Comparison with Previous Studies}
Our results are similar to [previous work] in that [similarity]. However, we found [difference].

\section{Implications}
These findings have several implications:
\begin{enumerate}
\item Theoretical implication
\item Practical implication
\item Methodological implication
\end{enumerate}

\section{Limitations}
This study has several limitations:
\begin{itemize}
\item Limitation 1
\item Limitation 2
\item Limitation 3
\end{itemize}

\section{Future Research}
Future research should address [recommendations for future work].

\chapter{Conclusion}

This research investigated [topic] and found that [summary of main findings]. These results suggest [conclusions]. The findings contribute to [field] by [contribution].

\section{Recommendations}
Based on these findings, we recommend:
\begin{enumerate}
\item Recommendation 1
\item Recommendation 2
\item Recommendation 3
\end{enumerate}

\bibliographystyle{plain}
\bibliography{references}

\end{document}`,
  },
  {
    id: 47,
    title: "Internship Report",
    description: "Student internship report template",
    slug: "internship-report",
    previewUrl: "/templates/internship-report.pdf",
    category: "Reports",
    code: String.raw`\documentclass[12pt]{report}
\usepackage[margin=1in]{geometry}
\usepackage{graphicx}
\usepackage{hyperref}

\begin{document}

\begin{titlepage}
\begin{center}
\vspace*{2cm}

{\Large \textbf{Internship Report}}\\[1cm]
{\Huge \textbf{Report Title}}\\[1.5cm]

{\large Submitted by}\\[0.3cm]
{\Large Student Name}\\
{\large Student ID: 12345}\\[1cm]

{\large Internship at}\\[0.3cm]
{\Large Company Name}\\
{\large Department}\\[1cm]

{\large Duration: [Start Date] - [End Date]}\\[2cm]

{\large Submitted to}\\[0.3cm]
{\large Department of [Department]}\\
{\large University Name}\\[1cm]

{\large \today}

\end{center}
\end{titlepage}

\chapter*{Acknowledgments}
\addcontentsline{toc}{chapter}{Acknowledgments}

I would like to express my sincere gratitude to [Supervisor Name] for their guidance and support throughout my internship. I am also grateful to [other people] for [their contributions].

\chapter*{Abstract}
\addcontentsline{toc}{chapter}{Abstract}

This report documents my internship experience at [Company Name] in the [Department] from [dates]. During this period, I worked on [main projects/responsibilities]. The internship provided valuable experience in [skills/areas] and enhanced my understanding of [field/industry].

\tableofcontents

\chapter{Introduction}

\section{Background}
This internship was undertaken as part of the requirements for [degree/program] at [University Name].

\section{Objectives}
The main objectives of this internship were to:
\begin{enumerate}
\item Gain practical experience in [field]
\item Develop skills in [specific skills]
\item Apply theoretical knowledge to real-world problems
\item Explore career opportunities in [industry]
\end{enumerate}

\chapter{Company Overview}

\section{Company Profile}
[Company Name] is a [type of company] founded in [year]. The company specializes in [services/products] and serves [market/clients].

\section{Department Description}
I was assigned to the [Department Name] which is responsible for [department functions].

\section{Organizational Structure}
[Description of relevant organizational structure]

\chapter{Internship Activities}

\section{Week-by-Week Summary}

\subsection{Weeks 1-2: Orientation and Initial Training}
During the first two weeks, I underwent orientation and training in [areas]. This included [specific activities].

\subsection{Weeks 3-6: Main Project Work}
The main phase of my internship involved [description of main work]. My responsibilities included:
\begin{itemize}
\item Task 1
\item Task 2
\item Task 3
\end{itemize}

\subsection{Weeks 7-8: Project Completion}
The final weeks focused on [final activities and wrap-up].

\section{Major Projects}

\subsection{Project 1: [Title]}
\textbf{Description:} [What the project was about]

\textbf{My Role:} [What you did]

\textbf{Skills Used:} [Technical and soft skills applied]

\textbf{Outcome:} [Results and impact]

\subsection{Project 2: [Title]}
[Same structure as above]

\section{Daily Responsibilities}
My regular responsibilities included [daily tasks].

\chapter{Skills and Learning Outcomes}

\section{Technical Skills Acquired}
\begin{itemize}
\item Skill 1: [Description and proficiency level]
\item Skill 2: [Description and proficiency level]
\item Skill 3: [Description and proficiency level]
\end{itemize}

\section{Professional Skills Developed}
\begin{itemize}
\item Communication skills
\item Teamwork and collaboration
\item Time management
\item Problem-solving
\end{itemize}

\section{Application of Academic Knowledge}
I was able to apply knowledge from [specific courses] to [practical situations]. For example, [specific example].

\chapter{Challenges and Solutions}

\section{Challenges Encountered}
During my internship, I faced several challenges:

\subsection{Challenge 1}
[Description of challenge and how it was addressed]

\subsection{Challenge 2}
[Description of challenge and how it was addressed]

\section{Problem-Solving Approaches}
I learned to approach problems by [methodology].

\chapter{Conclusions and Recommendations}

\section{Overall Experience}
My internship at [Company Name] was extremely valuable. I gained [key takeaways].

\section{Connection to Academic Studies}
The internship reinforced concepts from [courses] and provided practical context for [theories/concepts].

\section{Career Insights}
This experience has clarified my career goals. I now understand that [insights about career path].

\section{Recommendations}
\subsection{For the Company}
[Suggestions for the company, if appropriate]

\subsection{For Future Interns}
I would recommend that future interns:
\begin{itemize}
\item Recommendation 1
\item Recommendation 2
\item Recommendation 3
\end{itemize}

\chapter*{Appendices}
\addcontentsline{toc}{chapter}{Appendices}

\section*{Appendix A: Work Samples}
[Description or inclusion of work samples, if appropriate]

\section*{Appendix B: Photos/Documentation}
[Any relevant documentation]

\end{document}`,
  },
  {
    id: 48,
    title: "Newsletter",
    description: "Professional newsletter template",
    slug: "newsletter",
    previewUrl: "/templates/newsletter.pdf",
    category: "Business",
    code: String.raw`\documentclass[11pt]{article}
\usepackage[margin=0.75in]{geometry}
\usepackage{multicol}
\usepackage{graphicx}
\usepackage{xcolor}
\usepackage{tcolorbox}

\definecolor{headerblue}{RGB}{0,102,204}
\definecolor{lightgray}{RGB}{240,240,240}

\pagestyle{empty}

\begin{document}

% Header
\begin{center}
{\color{headerblue}\rule{\linewidth}{3pt}}\\[0.2cm]
{\Huge \textbf{Organization Newsletter}}\\[0.2cm]
{\Large Month Year \textbar{} Volume X, Issue X}\\[0.2cm]
{\color{headerblue}\rule{\linewidth}{3pt}}
\end{center}

\vspace{0.3cm}

% Main Story
\begin{tcolorbox}[colback=lightgray,colframe=headerblue,title=\textbf{Feature Story}]
{\Large \textbf{Headline Goes Here}}

\vspace{0.2cm}

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. This is the main feature article that highlights the most important news or announcement.

Key points include:
\begin{itemize}
\item Important point 1
\item Important point 2
\item Important point 3
\end{itemize}
\end{tcolorbox}

\vspace{0.5cm}

\begin{multicols}{2}

\section*{{\color{headerblue}News \& Updates}}

\subsection*{Update Title 1}
Brief description of this update or news item. Include relevant details and any action items for readers.

\subsection*{Update Title 2}
Another important update for the community. This could be an event announcement, policy change, or achievement.

\subsection*{Update Title 3}
Additional news item with relevant information for the audience.

\columnbreak

\section*{{\color{headerblue}Upcoming Events}}

\textbf{Event Name 1}\\
Date: January 15, 2025\\
Time: 2:00 PM - 4:00 PM\\
Location: Main Hall\\
Description: Brief event description.

\vspace{0.3cm}

\textbf{Event Name 2}\\
Date: January 22, 2025\\
Time: 10:00 AM - 12:00 PM\\
Location: Conference Room\\
Description: Brief event description.

\end{multicols}

\vspace{0.3cm}

\begin{center}
{\color{headerblue}\rule{\linewidth}{1pt}}
\end{center}

\begin{multicols}{2}

\section*{{\color{headerblue}Spotlight}}

\textbf{Member/Employee Spotlight}

This month we recognize [Name] for [achievement or contribution]. [Brief description of their work and impact].

\textquotedblleft Quote from the person being featured about their experience or perspective.\textquotedblright

\columnbreak

\section*{{\color{headerblue}Tips \& Resources}}

\begin{itemize}
\item \textbf{Tip 1:} Helpful advice or resource
\item \textbf{Tip 2:} Another useful tip
\item \textbf{Tip 3:} Additional resource
\item \textbf{Tip 4:} More helpful information
\end{itemize}

\end{multicols}

\vspace{0.3cm}

\begin{center}
{\color{headerblue}\rule{\linewidth}{1pt}}
\end{center}

\vspace{0.3cm}

\section*{{\color{headerblue}Did You Know?}}

\begin{tcolorbox}[colback=white,colframe=headerblue]
Interesting fact or statistic related to your organization or field. This section can be used to educate or engage readers with surprising or useful information.
\end{tcolorbox}

\vspace{0.3cm}

\begin{multicols}{3}

\section*{{\color{headerblue}Quick Links}}

\begin{itemize}
\item Website
\item Portal
\item Resources
\item Contact
\end{itemize}

\columnbreak

\section*{{\color{headerblue}Contact Info}}

Email: info@org.com\\
Phone: (555) 123-4567\\
Address: 123 Main St

\columnbreak

\section*{{\color{headerblue}Follow Us}}

\begin{itemize}
\item Twitter
\item LinkedIn
\item Facebook
\item Instagram
\end{itemize}

\end{multicols}

\vspace{0.3cm}

\begin{center}
{\color{headerblue}\rule{\linewidth}{3pt}}\\[0.1cm]
{\small \textit{Organization Name \textbar{} www.organization.com \textbar{} info@organization.com}}
\end{center}

\end{document}`,
  },
  {
    id: 49,
    title: "Questionnaire",
    description: "Research survey and questionnaire template",
    slug: "questionnaire",
    previewUrl: "/templates/questionnaire.pdf",
    category: "Other",
    code: String.raw`\documentclass[11pt]{article}
\usepackage[margin=1in]{geometry}
\usepackage{enumitem}
\usepackage{amsmath}
\usepackage{amssymb}
\usepackage{array}

\begin{document}

\begin{center}
{\Large \textbf{Research Questionnaire}}\\[0.3cm]
{\large Study Title}\\[0.5cm]
\end{center}

\section*{Participant Information}

\noindent
Thank you for participating in this study. This questionnaire should take approximately [X] minutes to complete. Your responses will be kept confidential and used only for research purposes.

\vspace{0.3cm}

\noindent
\textbf{Participant ID:} \underline{\hspace{5cm}}\\
\textbf{Date:} \underline{\hspace{5cm}}

\section*{Instructions}

Please answer all questions honestly. There are no right or wrong answers. For multiple choice questions, select the option that best represents your view. For open-ended questions, please provide detailed responses.

\section*{Part 1: Demographic Information}

\begin{enumerate}[leftmargin=*]

\item Age: 
\begin{itemize}[label=$\square$]
\item 18-24
\item 25-34
\item 35-44
\item 45-54
\item 55-64
\item 65+
\end{itemize}

\item Gender:
\begin{itemize}[label=$\square$]
\item Male
\item Female
\item Non-binary
\item Prefer not to say
\item Other: \underline{\hspace{4cm}}
\end{itemize}

\item Education Level:
\begin{itemize}[label=$\square$]
\item High School
\item Some College
\item Bachelor's Degree
\item Master's Degree
\item Doctoral Degree
\item Other: \underline{\hspace{4cm}}
\end{itemize}

\item Occupation: \underline{\hspace{10cm}}

\end{enumerate}

\section*{Part 2: Main Questions}

\begin{enumerate}[leftmargin=*, resume]

\item On a scale of 1-5, how would you rate [topic]?\\
(1 = Very Poor, 5 = Excellent)

\begin{center}
\begin{tabular}{ccccc}
1 $\square$ & 2 $\square$ & 3 $\square$ & 4 $\square$ & 5 $\square$
\end{tabular}
\end{center}

\item How often do you [activity]?
\begin{itemize}[label=$\square$]
\item Daily
\item Several times a week
\item Once a week
\item Several times a month
\item Rarely
\item Never
\end{itemize}

\item Please indicate your level of agreement with the following statements:

\begin{center}
\begin{tabular}{|p{4.8cm}|*{5}{>{\centering\arraybackslash}p{1.7cm}|}}
\hline
\textbf{Statement} & \textbf{Strongly Disagree} & \textbf{Disagree} & \textbf{Neutral} & \textbf{Agree} & \textbf{Strongly Agree} \\
\hline
Statement 1 & $\square$ & $\square$ & $\square$ & $\square$ & $\square$ \\
\hline
Statement 2 & $\square$ & $\square$ & $\square$ & $\square$ & $\square$ \\
\hline
Statement 3 & $\square$ & $\square$ & $\square$ & $\square$ & $\square$ \\
\hline
\end{tabular}
\end{center}

\item Which of the following apply to you? (Select all that apply)
\begin{itemize}[label=$\square$]
\item Option A
\item Option B
\item Option C
\item Option D
\item None of the above
\end{itemize}

\item In your opinion, what is the most important factor regarding [topic]?

\vspace{3cm}

\item Please describe your experience with [topic]:

\vspace{3cm}

\item What improvements would you suggest?

\vspace{3cm}

\end{enumerate}

\section*{Part 3: Additional Comments}

\begin{enumerate}[leftmargin=*, resume]

\item Is there anything else you would like to share about [topic]?

\vspace{4cm}

\end{enumerate}

\vspace{1cm}

\begin{center}
\textbf{Thank you for your participation!}\\[0.3cm]
For questions about this study, please contact:\\
Researcher Name \textbar{} Email \textbar{} Phone
\end{center}

\end{document}`,
  },
  {
    id: 50,
    title: "Table Template",
    description: "Professional table layouts and formatting",
    slug: "table-template",
    previewUrl: "/templates/table-template.pdf",
    category: "Other",
    seoTitle: "LaTeX Table Templates & Examples | Free Download",
    code: String.raw`\documentclass[11pt]{article}
\usepackage[margin=1in]{geometry}
\usepackage{booktabs}
\usepackage{array}
\usepackage[table]{xcolor}
\usepackage{multirow}

\title{LaTeX Table Examples}
\author{Your Name}
\date{\today}

\begin{document}
\maketitle

\section{Basic Table}

\begin{table}[h]
\centering
\caption{Simple table example}
\begin{tabular}{|l|c|r|}
\hline
\textbf{Left} & \textbf{Center} & \textbf{Right} \\
\hline
Data 1 & Data 2 & Data 3 \\
Data 4 & Data 5 & Data 6 \\
Data 7 & Data 8 & Data 9 \\
\hline
\end{tabular}
\end{table}

\section{Professional Table with Booktabs}

\begin{table}[h]
\centering
\caption{Professional table with booktabs}
\begin{tabular}{@{}llr@{}}
\toprule
\textbf{Item} & \textbf{Description} & \textbf{Value} \\
\midrule
Item A & First item & 100 \\
Item B & Second item & 200 \\
Item C & Third item & 300 \\
\midrule
\textbf{Total} & & \textbf{600} \\
\bottomrule
\end{tabular}
\end{table}

\section{Table with Custom Column Widths}

\begin{table}[h]
\centering
\caption{Table with paragraph columns}
\begin{tabular}{|p{3cm}|p{5cm}|p{3cm}|}
\hline
\textbf{Name} & \textbf{Description} & \textbf{Status} \\
\hline
Project A & This is a longer description that will wrap within the column & Complete \\
\hline
Project B & Another description that demonstrates text wrapping & In Progress \\
\hline
Project C & Final project description & Pending \\
\hline
\end{tabular}
\end{table}

\section{Colored Table}

\begin{table}[h]
\centering
\caption{Table with colored rows}
\begin{tabular}{|l|c|c|c|}
\hline
\rowcolor{blue!20}
\textbf{Category} & \textbf{Q1} & \textbf{Q2} & \textbf{Q3} \\
\hline
Sales & \$10,000 & \$12,000 & \$15,000 \\
\rowcolor{gray!10}
Marketing & \$5,000 & \$6,000 & \$7,000 \\
Operations & \$8,000 & \$8,500 & \$9,000 \\
\rowcolor{gray!10}
R\&D & \$15,000 & \$16,000 & \$17,000 \\
\hline
\end{tabular}
\end{table}

\section{Table with Multirow and Multicolumn}

\begin{table}[h]
\centering
\caption{Complex table with merged cells}
\begin{tabular}{|l|c|c|c|}
\hline
\multirow{2}{*}{\textbf{Item}} & \multicolumn{3}{c|}{\textbf{Quarters}} \\
\cline{2-4}
& Q1 & Q2 & Q3 \\
\hline
Revenue & 100 & 120 & 150 \\
Costs & 60 & 70 & 80 \\
\hline
\textbf{Profit} & \textbf{40} & \textbf{50} & \textbf{70} \\
\hline
\end{tabular}
\end{table}

\section{Data Table}

\begin{table}[h]
\centering
\caption{Scientific data table}
\begin{tabular}{@{}lcccc@{}}
\toprule
\textbf{Experiment} & \textbf{Trial 1} & \textbf{Trial 2} & \textbf{Trial 3} & \textbf{Mean} \\
\midrule
Test A & 5.2 & 5.4 & 5.3 & 5.3 \\
Test B & 7.1 & 7.3 & 7.0 & 7.1 \\
Test C & 9.8 & 9.9 & 9.7 & 9.8 \\
\midrule
\textbf{Average} & \textbf{7.4} & \textbf{7.5} & \textbf{7.3} & \textbf{7.4} \\
\bottomrule
\end{tabular}
\end{table}

\section{Comparison Table}

\begin{table}[h]
\centering
\caption{Feature comparison}
\begin{tabular}{|l|c|c|c|}
\hline
\textbf{Feature} & \textbf{Plan A} & \textbf{Plan B} & \textbf{Plan C} \\
\hline
Storage & 10 GB & 100 GB & Unlimited \\
Users & 1 & 5 & Unlimited \\
Support & Email & Email + Chat & 24/7 Phone \\
Price & \$10/mo & \$50/mo & \$100/mo \\
\hline
\end{tabular}
\end{table}

\section{Schedule Table}

\begin{table}[h]
\centering
\caption{Weekly schedule}
\begin{tabular}{|l|p{2cm}|p{2cm}|p{2cm}|p{2cm}|}
\hline
\textbf{Time} & \textbf{Monday} & \textbf{Tuesday} & \textbf{Wednesday} & \textbf{Thursday} \\
\hline
9:00 AM & Meeting & Project Work & Meeting & Review \\
\hline
11:00 AM & Development & Development & Development & Testing \\
\hline
2:00 PM & Testing & Documentation & Client Call & Planning \\
\hline
4:00 PM & Email & Meetings & Code Review & Wrap-up \\
\hline
\end{tabular}
\end{table}

\end{document}`,
  },
  {
    id: 51,
    title: "Bibliography",
    description: "Standalone bibliography and references template",
    slug: "bibliography",
    previewUrl: "/templates/bibliography.pdf",
    category: "Academic",
    code: String.raw`\documentclass[11pt]{article}
\usepackage[margin=1in]{geometry}
\usepackage{natbib}

\title{Bibliography and References Guide}
\author{Your Name}
\date{\today}

\begin{document}
\maketitle

\section{Introduction}

This document demonstrates various citation and bibliography styles in LaTeX. Below are examples of how to cite different types of sources and how they appear in the bibliography.

\section{Citation Examples}

\subsection{Books}
According to \citet{knuth1984}, typesetting is an art. The seminal work on algorithms \citep{cormen2009} provides comprehensive coverage.

\subsection{Journal Articles}
Recent research \citep{smith2020} has shown significant advances. Multiple studies \citep{jones2019,brown2021} support this conclusion.

\subsection{Conference Papers}
The methodology was first presented at a conference \citep{anderson2018}.

\subsection{Web Resources}
Online documentation \citep{latex2023} is available for reference.

\section{Different Citation Formats}

\begin{itemize}
\item Parenthetical: \citep{knuth1984}
\item Textual: \citet{knuth1984}
\item Author only: \citeauthor{knuth1984}
\item Year only: \citeyear{knuth1984}
\item Multiple citations: \citep{smith2020,jones2019}
\end{itemize}

\section{References Section}

The bibliography below is automatically generated from the citations in the document. Different bibliography styles (APA, IEEE, Chicago, etc.) can be used by changing the bibliographystyle command.

% Bibliography
\bibliographystyle{apalike}

\begin{thebibliography}{99}

\bibitem[Knuth, 1984]{knuth1984}
Knuth, D. E. (1984).
\textit{The TeXbook}.
Addison-Wesley Professional.

\bibitem[Cormen et al., 2009]{cormen2009}
Cormen, T. H., Leiserson, C. E., Rivest, R. L., and Stein, C. (2009).
\textit{Introduction to Algorithms}, 3rd edition.
MIT Press.

\bibitem[Smith, 2020]{smith2020}
Smith, J. (2020).
Recent advances in computational methods.
\textit{Journal of Computer Science}, 45(3), 123-145.

\bibitem[Jones, 2019]{jones2019}
Jones, M. (2019).
A survey of modern techniques.
\textit{ACM Computing Surveys}, 52(1), 1-35.

\bibitem[Brown and Davis, 2021]{brown2021}
Brown, R. and Davis, S. (2021).
New perspectives on machine learning.
\textit{IEEE Transactions on Pattern Analysis and Machine Intelligence}, 43(7), 2456-2470.

\bibitem[Anderson et al., 2018]{anderson2018}
Anderson, P., Wilson, K., and Lee, C. (2018).
Novel approaches to data analysis.
In \textit{Proceedings of the International Conference on Data Science}, pages 234-241.

\bibitem[LaTeX Project, 2023]{latex2023}
LaTeX Project (2023).
\textit{LaTeX Documentation}.
Available at: https://www.latex-project.org/help/documentation/
[Accessed: January 2023].

\bibitem[Miller, 2022]{miller2022}
Miller, T. (2022).
\textit{Advanced Topics in Computer Science}.
PhD thesis, University of Example.

\bibitem[Taylor and Clark, 2020]{taylor2020}
Taylor, A. and Clark, B. (2020).
Statistical methods in research.
Technical Report TR-2020-01, Research Institute.

\bibitem[White, 2019]{white2019}
White, E. (2019).
Introduction to LaTeX.
In Johnson, R., editor, \textit{Academic Writing Tools}, chapter 3, pages 45-78.
Academic Press.

\end{thebibliography}

\section{Notes on Bibliography Management}

For larger projects, consider using BibTeX or BibLaTeX with external .bib files. This allows for:

\begin{itemize}
\item Centralized reference management
\item Automatic formatting
\item Easy reuse across documents
\item Integration with reference managers (Zotero, Mendeley, etc.)
\end{itemize}

\subsection{Common Bibliography Styles}

\begin{itemize}
\item \texttt{plain}: Basic style, sorted alphabetically
\item \texttt{apalike}: APA-like style
\item \texttt{ieeetr}: IEEE Transaction style
\item \texttt{acm}: ACM style
\item \texttt{chicago}: Chicago Manual of Style
\end{itemize}

\end{document}`,
  },
  {
    id: 52,
    title: "Memo",
    description: "Professional business memo template",
    slug: "memo",
    previewUrl: "/templates/memo.pdf",
    category: "Business",
    code: String.raw`\documentclass[11pt]{article}
\usepackage[margin=1in]{geometry}
\usepackage{graphicx}

\pagestyle{empty}

\begin{document}

\begin{center}
{\Large \textbf{MEMORANDUM}}
\end{center}

\vspace{0.5cm}

\noindent
\textbf{TO:} Recipients Name, Title\\
\textbf{FROM:} Your Name, Title\\
\textbf{DATE:} \today\\
\textbf{RE:} Subject of Memo

\vspace{0.5cm}

\noindent
\rule{\linewidth}{0.5pt}

\vspace{0.5cm}

\section*{Purpose}

This memo is to inform you about topic. The purpose of this communication is to briefly describe the main purpose or reason for the memo.

\section*{Background}

Provide relevant background information or context. Explain the situation or issue that prompted this memo. Include any necessary details that will help recipients understand the matter at hand.

\section*{Discussion}

Present the main points or details:

\begin{itemize}
\item \textbf{Point 1:} First key point or finding
\item \textbf{Point 2:} Second important consideration
\item \textbf{Point 3:} Additional relevant information
\item \textbf{Point 4:} Further details as needed
\end{itemize}

Additional analysis or explanation of the situation. Provide any data, evidence, or reasoning that supports your points.

\section*{Recommendation/Action Items}

Based on the discussion above, the following actions are recommended:

\begin{enumerate}
\item Action item 1 - Responsible party and deadline
\item Action item 2 - Responsible party and deadline
\item Action item 3 - Responsible party and deadline
\end{enumerate}

\section*{Conclusion}

Summarize the key takeaway or next steps. Provide any final thoughts or emphasize the importance of the matter.

\vspace{1cm}

\noindent
If you have any questions or need additional information, please contact me at email@company.com or extension 1234.

\end{document}`,
  },
  {
    id: 53,
    title: "Manuscript",
    description: "Book manuscript template for novels and non-fiction",
    slug: "manuscript",
    previewUrl: "/templates/manuscript.pdf",
    category: "Academic",
    code: String.raw`\documentclass[12pt]{book}
\usepackage[margin=1in]{geometry}
\usepackage{setspace}
\doublespacing
\usepackage{fancyhdr}

\pagestyle{fancy}
\fancyhf{}
\fancyhead[RO]{\thepage}
\fancyhead[LE]{\thepage}
\fancyhead[LO]{Author Last Name / BOOK TITLE}
\fancyhead[RE]{Author Last Name / BOOK TITLE}
\renewcommand{\headrulewidth}{0pt}

\begin{document}

\begin{titlepage}
\begin{flushleft}
Your Name\\
Street Address\\
City, State ZIP\\
Phone Number\\
Email Address\\
Word Count: Approximately XX,XXX words
\end{flushleft}

\vspace{3cm}

\begin{center}
{\Huge \textbf{BOOK TITLE}}\\[1cm]
{\Large by}\\[1cm]
{\LARGE Your Name}
\end{center}
\end{titlepage}

\frontmatter

\chapter*{Dedication}
To those who inspire us to write.

\chapter*{Acknowledgments}
I would like to thank individuals who helped bring this book to life.

\tableofcontents

\mainmatter

\chapter{Chapter One Title}

The opening paragraph of your first chapter should hook the reader immediately. It should establish the tone, introduce key elements, and draw the reader into your story or subject matter.

Continue with the narrative or exposition. Each paragraph should flow naturally into the next, building your story or argument systematically.

New scenes or major transitions can be indicated with extra spacing or section breaks.

\section*{}

When you need a scene break within a chapter, you can use a centered symbol or simply extra white space.

The story continues with the new scene. Maintain consistency in your narrative voice and style throughout.

\chapter{Chapter Two Title}

The second chapter continues the narrative, building on what was established in the first chapter. Character development, plot progression, and thematic elements should continue to unfold naturally.

Each chapter should have a clear purpose in advancing your story or argument. Consider pacing, tension, and reader engagement as you write.

\chapter{Chapter Three Title}

Continue building your narrative or exposition. Develop characters, advance plot points, or present your arguments and evidence systematically.

Remember to:
\begin{itemize}
\item Show, don't tell (for fiction)
\item Maintain consistent point of view
\item Develop compelling characters or clear arguments
\item Create engaging dialogue (for fiction)
\item Build appropriate pacing and tension
\end{itemize}

\chapter{Conclusion or Final Chapter}

Bring your narrative or argument to a satisfying conclusion. Resolve major plot points or synthesize your key arguments. Leave the reader with something meaningful to consider.

\backmatter

\chapter*{Author Bio}
Your Name is a writer who background and credentials. Previous publications or relevant experience.

\end{document}`,
  },
  {
    id: 54,
    title: "Recipe Book",
    description: "Cookbook and recipe collection template",
    slug: "recipe-book",
    previewUrl: "/templates/recipe-book.pdf",
    category: "Other",
    code: String.raw`\documentclass[11pt]{book}
\usepackage[margin=1in]{geometry}
\usepackage{graphicx}
\usepackage{enumitem}
\usepackage{multicol}
\usepackage{xcolor}

\definecolor{recipecolor}{RGB}{139,69,19}

\begin{document}

\begin{titlepage}
\begin{center}
\vspace*{2cm}

{\Huge \textbf{My Recipe Collection}}\\[1cm]
{\Large Delicious Recipes for Every Occasion}\\[2cm]

{\large Compiled by}\\[0.5cm]
{\Large Your Name}\\[3cm]

\today
\end{center}
\end{titlepage}

\tableofcontents

\chapter{Appetizers \& Starters}\label{ch:appetizers}

\section*{Bruschetta}\label{rec:bruschetta}

\textbf{Servings:} 6 \textbar{} \textbf{Prep Time:} 15 min \textbar{} \textbf{Cook Time:} 5 min

\subsection*{Ingredients}

\begin{itemize}[leftmargin=*]
\item 1 French baguette, sliced
\item 4 ripe tomatoes, diced
\item 3 cloves garlic (1 whole, 2 minced)
\item 1/4 cup fresh basil, chopped
\item 2 tablespoons olive oil
\item 1 tablespoon balsamic vinegar
\item Salt and pepper to taste
\end{itemize}

\subsection*{Instructions}

\begin{enumerate}[leftmargin=*]
\item Preheat oven to 400°F (200°C).
\item Brush bread slices with olive oil and toast in oven until golden, about 5 minutes.
\item Mix tomatoes, minced garlic, basil, vinegar, salt, and pepper in a bowl.
\item Rub toasted bread with whole garlic clove.
\item Top with tomato mixture and serve immediately.
\end{enumerate}

\subsection*{Notes}

Best served fresh. Can prepare tomato mixture 1 hour ahead and refrigerate.

\chapter{Main Courses}\label{ch:mains}

\section*{Classic Spaghetti Carbonara}\label{rec:carbonara}

\textbf{Servings:} 4 \textbar{} \textbf{Prep Time:} 10 min \textbar{} \textbf{Cook Time:} 20 min

\subsection*{Ingredients}

\begin{itemize}[leftmargin=*]
\item 1 lb spaghetti
\item 6 oz pancetta or bacon, diced
\item 4 large eggs
\item 1 cup Parmesan cheese, grated
\item 2 cloves garlic, minced
\item Salt and black pepper to taste
\item Fresh parsley for garnish
\end{itemize}

\subsection*{Instructions}

\begin{enumerate}[leftmargin=*]
\item Bring large pot of salted water to boil. Cook spaghetti according to package directions.
\item Meanwhile, cook pancetta in large skillet over medium heat until crispy, about 8 minutes.
\item In bowl, whisk together eggs, Parmesan, and black pepper.
\item Reserve 1 cup pasta water, then drain pasta.
\item Add hot pasta to skillet with pancetta. Remove from heat.
\item Quickly stir in egg mixture, adding pasta water as needed to create creamy sauce.
\item Serve immediately with extra Parmesan and parsley.
\end{enumerate}

\subsection*{Tips}

The key is to work quickly and off heat when adding eggs to prevent scrambling.

\chapter{Desserts}\label{ch:desserts}

\section*{Chocolate Chip Cookies}\label{rec:cookies}

\textbf{Servings:} 24 cookies \textbar{} \textbf{Prep Time:} 15 min \textbar{} \textbf{Cook Time:} 12 min

\subsection*{Ingredients}

\begin{multicols}{2}
\begin{itemize}[leftmargin=*]
\item 2 1/4 cups all-purpose flour
\item 1 tsp baking soda
\item 1 tsp salt
\item 1 cup butter, softened
\item 3/4 cup granulated sugar
\item 3/4 cup brown sugar
\item 2 large eggs
\item 2 tsp vanilla extract
\item 2 cups chocolate chips
\end{itemize}
\end{multicols}

\subsection*{Instructions}

\begin{enumerate}[leftmargin=*]
\item Preheat oven to 375°F (190°C).
\item Mix flour, baking soda, and salt in bowl.
\item Beat butter and both sugars until creamy.
\item Add eggs and vanilla, beat well.
\item Gradually blend in flour mixture.
\item Stir in chocolate chips.
\item Drop rounded tablespoons onto ungreased cookie sheets.
\item Bake 9-11 minutes or until golden brown.
\item Cool on baking sheets for 2 minutes, then transfer to wire rack.
\end{enumerate}

\subsection*{Variations}

Try adding nuts, using different chocolate types, or substituting half the chocolate chips with M\&Ms.

\chapter{Index}

\begin{multicols}{2}
\textbf{A}\\
Appetizers, \pageref{ch:appetizers}

\textbf{B}\\
Bruschetta, \pageref{rec:bruschetta}

\textbf{C}\\
Carbonara, \pageref{rec:carbonara}\\
Chocolate Chip Cookies, \pageref{rec:cookies}

\textbf{D}\\
Desserts, \pageref{ch:desserts}

\textbf{M}\\
Main Courses, \pageref{ch:mains}

\textbf{P}\\
Pasta, \pageref{rec:carbonara}

\textbf{S}\\
Spaghetti, \pageref{rec:carbonara}
\end{multicols}

\end{document}`,
  },
  {
    id: 55,
    title: "Flyer",
    description: "Marketing flyer and promotional one-page template",
    slug: "flyer",
    previewUrl: "/templates/flyer.pdf",
    category: "Business",
    code: String.raw`\documentclass[11pt]{article}
\usepackage[margin=0.5in]{geometry}
\usepackage{graphicx}
\usepackage{xcolor}
\usepackage{tikz}

\definecolor{primarycolor}{RGB}{33,150,243}
\definecolor{accentcolor}{RGB}{255,193,7}

\pagestyle{empty}

\begin{document}

\begin{center}

% Header
\colorbox{primarycolor}{%
\begin{minipage}{\dimexpr\textwidth-2\fboxsep}
\centering
\vspace{0.5cm}
{\Huge \textcolor{white}{\textbf{EVENT TITLE}}}\\[0.3cm]
{\Large \textcolor{white}{Catchy Subtitle or Tagline Here}}\\[0.5cm]
\end{minipage}
}

\vspace{1cm}

% Main content
\begin{minipage}{0.9\textwidth}

{\LARGE \textcolor{primarycolor}{\textbf{Join Us for an Amazing Experience!}}}

\vspace{0.8cm}

{\large
Don't miss this incredible opportunity to be part of something special. Whether you're a first-timer or a regular participant, this event promises to deliver excitement, learning, and unforgettable memories.
}

\vspace{1cm}

% Event details box
\colorbox{accentcolor!20}{%
\begin{minipage}{\dimexpr\textwidth-2\fboxsep}
\vspace{0.3cm}
\begin{center}

{\Large \textbf{EVENT DETAILS}}

\vspace{0.5cm}

\begin{tabular}{rl}
\textbf{Date:} & Saturday, March 15, 2025 \\[0.3cm]
\textbf{Time:} & 2:00 PM - 6:00 PM \\[0.3cm]
\textbf{Location:} & Main Event Center \\
& 123 Main Street \\
& City, State 12345 \\[0.3cm]
\textbf{Admission:} & Free (Registration Required) \\
\end{tabular}

\end{center}
\vspace{0.3cm}
\end{minipage}
}

\vspace{1cm}

% Features or highlights
{\Large \textcolor{primarycolor}{\textbf{What to Expect:}}}

\vspace{0.5cm}

\begin{itemize}
\item \textbf{Amazing Activities:} Hands-on workshops and interactive sessions
\item \textbf{Expert Speakers:} Learn from industry leaders and professionals
\item \textbf{Networking:} Connect with like-minded individuals
\item \textbf{Refreshments:} Complimentary food and beverages
\item \textbf{Prizes:} Exciting giveaways and competitions
\end{itemize}

\vspace{1cm}

% Call to action
\colorbox{primarycolor}{%
\begin{minipage}{\dimexpr\textwidth-2\fboxsep}
\begin{center}
\vspace{0.5cm}
{\Huge \textcolor{white}{\textbf{REGISTER NOW!}}}\\[0.3cm]
{\Large \textcolor{white}{Visit: www.eventwebsite.com}}\\
{\Large \textcolor{white}{Email: info@event.com}}\\
{\Large \textcolor{white}{Phone: (555) 123-4567}}\\[0.5cm]
\end{center}
\end{minipage}
}

\vspace{0.5cm}

{\footnotesize Limited spaces available. Early registration recommended.}

\end{minipage}

\end{center}

\end{document}`,
  },
  {
    id: 56,
    title: "Business Card",
    description: "Professional business card template",
    slug: "business-card",
    previewUrl: "/templates/business-card.pdf",
    category: "Business",
    code: String.raw`\documentclass[11pt]{article}
\usepackage[margin=0in, paperwidth=3.5in, paperheight=2in]{geometry}
\usepackage{xcolor}
\usepackage{graphicx}

\definecolor{cardcolor}{RGB}{41,128,185}
\pagestyle{empty}
% No padding around \colorbox and no paragraph indent, so each 3.5 x 2 in
% design fills its page exactly instead of spilling onto the next one.
\setlength{\fboxsep}{0pt}
\setlength{\parindent}{0pt}
\setlength{\topskip}{0pt}

\begin{document}

% Front of card
\noindent
\colorbox{cardcolor}{%
\begin{minipage}[c][2in][c]{3.5in}
\centering
\vspace{0.3in}
{\Huge \textcolor{white}{\textbf{YOUR NAME}}}\\[0.1in]
{\Large \textcolor{white}{Professional Title}}\\[0.3in]
\end{minipage}%
}

\vfill
\pagebreak

% Back of card
\noindent
\begin{minipage}[c][2in][c]{3.5in}
\centering
\vspace{0.2in}

{\large \textbf{CONTACT INFORMATION}}\\[0.2in]

\begin{tabular}{rl}
\textbf{Phone:} & (555) 123-4567 \\
\textbf{Email:} & your.name@email.com \\
\textbf{Website:} & www.yourwebsite.com \\
\textbf{LinkedIn:} & linkedin.com/in/yourname \\
\end{tabular}

\vspace{0.2in}

\textbf{Company Name}\\
123 Business Street\\
City, State 12345

\vspace{0.1in}
\end{minipage}

\vfill

% Alternative single-sided design
\pagebreak

\noindent
\begin{minipage}[c][2in][c]{3.5in}
\vspace{0.15in}

\begin{minipage}{0.6\textwidth}
{\LARGE \textbf{Your Name}}\\[0.05in]
{\large Professional Title}\\[0.15in]

{\small
\textbf{Company Name}\\[0.05in]
Phone: (555) 123-4567\\
Email: your.name@email.com\\
Website: www.yourwebsite.com\\[0.05in]
123 Business Street\\
City, State 12345
}
\end{minipage}
\hfill
\begin{minipage}{0.35\textwidth}
\raggedleft
\colorbox{cardcolor}{%
\begin{minipage}[c][1.5in][c]{1in}
\centering
\textcolor{white}{\textbf{LOGO}}
\end{minipage}
}
\end{minipage}

\vspace{0.15in}
\end{minipage}

\end{document}`,
  },
  {
    id: 57,
    title: "Calendar",
    description: "Monthly and yearly calendar template",
    slug: "calendar",
    previewUrl: "/templates/calendar.pdf",
    category: "Other",
    code: String.raw`\documentclass[11pt]{article}
\usepackage[margin=0.5in, landscape]{geometry}
\usepackage[table]{xcolor}
\usepackage{tikz}
\usepackage{array}

\definecolor{headercolor}{RGB}{52,73,94}
\definecolor{weekendcolor}{RGB}{236,240,241}

% Day column for the monthly grid: seven 1.2in columns fit the 10in text width
\newcolumntype{D}{>{\centering\arraybackslash}p{1.2in}}

\pagestyle{empty}

\begin{document}

\begin{center}

{\Huge \textbf{March 2025}}

\vspace{0.5cm}

\begin{tabular}{|D|D|D|D|D|D|D|}
\hline
\rowcolor{headercolor}
\textcolor{white}{\textbf{Sunday}} & \textcolor{white}{\textbf{Monday}} & \textcolor{white}{\textbf{Tuesday}} & \textcolor{white}{\textbf{Wednesday}} & \textcolor{white}{\textbf{Thursday}} & \textcolor{white}{\textbf{Friday}} & \textcolor{white}{\textbf{Saturday}} \\
\hline
\cellcolor{weekendcolor} & & & & & & \cellcolor{weekendcolor} 1 \\[1.8cm]
\hline
\cellcolor{weekendcolor} 2 & 3 & 4 & 5 & 6 & 7 & \cellcolor{weekendcolor} 8 \\[1.8cm]
\hline
\cellcolor{weekendcolor} 9 & 10 & 11 & 12 & 13 & 14 & \cellcolor{weekendcolor} 15 \\[1.8cm]
\hline
\cellcolor{weekendcolor} 16 & 17 & 18 & 19 & 20 & 21 & \cellcolor{weekendcolor} 22 \\[1.8cm]
\hline
\cellcolor{weekendcolor} 23 & 24 & 25 & 26 & 27 & 28 & \cellcolor{weekendcolor} 29 \\[1.8cm]
\hline
\cellcolor{weekendcolor} 30 & 31 & & & & & \cellcolor{weekendcolor} \\[1.8cm]
\hline
\end{tabular}

\end{center}

\vfill

\textbf{Notes:}\\[0.2cm]
\rule{\linewidth}{0.5pt}\\[0.3cm]
\rule{\linewidth}{0.5pt}\\[0.3cm]
\rule{\linewidth}{0.5pt}

\pagebreak

% Yearly calendar
\begin{center}

{\Huge \textbf{2025 Year Calendar}}

\vspace{0.5cm}

\begin{minipage}[t]{0.3\textwidth}
\centering
\textbf{January}\\
\begin{tabular}{|c|c|c|c|c|c|c|}
\hline
S & M & T & W & T & F & S \\
\hline
& & & 1 & 2 & 3 & 4 \\
5 & 6 & 7 & 8 & 9 & 10 & 11 \\
12 & 13 & 14 & 15 & 16 & 17 & 18 \\
19 & 20 & 21 & 22 & 23 & 24 & 25 \\
26 & 27 & 28 & 29 & 30 & 31 & \\
\hline
\end{tabular}
\end{minipage}
\hfill
\begin{minipage}[t]{0.3\textwidth}
\centering
\textbf{February}\\
\begin{tabular}{|c|c|c|c|c|c|c|}
\hline
S & M & T & W & T & F & S \\
\hline
& & & & & & 1 \\
2 & 3 & 4 & 5 & 6 & 7 & 8 \\
9 & 10 & 11 & 12 & 13 & 14 & 15 \\
16 & 17 & 18 & 19 & 20 & 21 & 22 \\
23 & 24 & 25 & 26 & 27 & 28 & \\
\hline
\end{tabular}
\end{minipage}
\hfill
\begin{minipage}[t]{0.3\textwidth}
\centering
\textbf{March}\\
\begin{tabular}{|c|c|c|c|c|c|c|}
\hline
S & M & T & W & T & F & S \\
\hline
& & & & & & 1 \\
2 & 3 & 4 & 5 & 6 & 7 & 8 \\
9 & 10 & 11 & 12 & 13 & 14 & 15 \\
16 & 17 & 18 & 19 & 20 & 21 & 22 \\
23 & 24 & 25 & 26 & 27 & 28 & 29 \\
30 & 31 & & & & & \\
\hline
\end{tabular}
\end{minipage}

\vspace{0.5cm}

\begin{minipage}[t]{0.3\textwidth}
\centering
\textbf{April}\\
\begin{tabular}{|c|c|c|c|c|c|c|}
\hline
S & M & T & W & T & F & S \\
\hline
& & 1 & 2 & 3 & 4 & 5 \\
6 & 7 & 8 & 9 & 10 & 11 & 12 \\
13 & 14 & 15 & 16 & 17 & 18 & 19 \\
20 & 21 & 22 & 23 & 24 & 25 & 26 \\
27 & 28 & 29 & 30 & & & \\
\hline
\end{tabular}
\end{minipage}
\hfill
\begin{minipage}[t]{0.3\textwidth}
\centering
\textbf{May}\\
\begin{tabular}{|c|c|c|c|c|c|c|}
\hline
S & M & T & W & T & F & S \\
\hline
& & & & 1 & 2 & 3 \\
4 & 5 & 6 & 7 & 8 & 9 & 10 \\
11 & 12 & 13 & 14 & 15 & 16 & 17 \\
18 & 19 & 20 & 21 & 22 & 23 & 24 \\
25 & 26 & 27 & 28 & 29 & 30 & 31 \\
\hline
\end{tabular}
\end{minipage}
\hfill
\begin{minipage}[t]{0.3\textwidth}
\centering
\textbf{June}\\
\begin{tabular}{|c|c|c|c|c|c|c|}
\hline
S & M & T & W & T & F & S \\
\hline
1 & 2 & 3 & 4 & 5 & 6 & 7 \\
8 & 9 & 10 & 11 & 12 & 13 & 14 \\
15 & 16 & 17 & 18 & 19 & 20 & 21 \\
22 & 23 & 24 & 25 & 26 & 27 & 28 \\
29 & 30 & & & & & \\
\hline
\end{tabular}
\end{minipage}

\vspace{0.5cm}

\begin{minipage}[t]{0.3\textwidth}
\centering
\textbf{July}\\
\begin{tabular}{|c|c|c|c|c|c|c|}
\hline
S & M & T & W & T & F & S \\
\hline
& & 1 & 2 & 3 & 4 & 5 \\
6 & 7 & 8 & 9 & 10 & 11 & 12 \\
13 & 14 & 15 & 16 & 17 & 18 & 19 \\
20 & 21 & 22 & 23 & 24 & 25 & 26 \\
27 & 28 & 29 & 30 & 31 & & \\
\hline
\end{tabular}
\end{minipage}
\hfill
\begin{minipage}[t]{0.3\textwidth}
\centering
\textbf{August}\\
\begin{tabular}{|c|c|c|c|c|c|c|}
\hline
S & M & T & W & T & F & S \\
\hline
& & & & & 1 & 2 \\
3 & 4 & 5 & 6 & 7 & 8 & 9 \\
10 & 11 & 12 & 13 & 14 & 15 & 16 \\
17 & 18 & 19 & 20 & 21 & 22 & 23 \\
24 & 25 & 26 & 27 & 28 & 29 & 30 \\
31 & & & & & & \\
\hline
\end{tabular}
\end{minipage}
\hfill
\begin{minipage}[t]{0.3\textwidth}
\centering
\textbf{September}\\
\begin{tabular}{|c|c|c|c|c|c|c|}
\hline
S & M & T & W & T & F & S \\
\hline
& 1 & 2 & 3 & 4 & 5 & 6 \\
7 & 8 & 9 & 10 & 11 & 12 & 13 \\
14 & 15 & 16 & 17 & 18 & 19 & 20 \\
21 & 22 & 23 & 24 & 25 & 26 & 27 \\
28 & 29 & 30 & & & & \\
\hline
\end{tabular}
\end{minipage}

\vspace{0.5cm}

\begin{minipage}[t]{0.3\textwidth}
\centering
\textbf{October}\\
\begin{tabular}{|c|c|c|c|c|c|c|}
\hline
S & M & T & W & T & F & S \\
\hline
& & & 1 & 2 & 3 & 4 \\
5 & 6 & 7 & 8 & 9 & 10 & 11 \\
12 & 13 & 14 & 15 & 16 & 17 & 18 \\
19 & 20 & 21 & 22 & 23 & 24 & 25 \\
26 & 27 & 28 & 29 & 30 & 31 & \\
\hline
\end{tabular}
\end{minipage}
\hfill
\begin{minipage}[t]{0.3\textwidth}
\centering
\textbf{November}\\
\begin{tabular}{|c|c|c|c|c|c|c|}
\hline
S & M & T & W & T & F & S \\
\hline
& & & & & & 1 \\
2 & 3 & 4 & 5 & 6 & 7 & 8 \\
9 & 10 & 11 & 12 & 13 & 14 & 15 \\
16 & 17 & 18 & 19 & 20 & 21 & 22 \\
23 & 24 & 25 & 26 & 27 & 28 & 29 \\
30 & & & & & & \\
\hline
\end{tabular}
\end{minipage}
\hfill
\begin{minipage}[t]{0.3\textwidth}
\centering
\textbf{December}\\
\begin{tabular}{|c|c|c|c|c|c|c|}
\hline
S & M & T & W & T & F & S \\
\hline
& 1 & 2 & 3 & 4 & 5 & 6 \\
7 & 8 & 9 & 10 & 11 & 12 & 13 \\
14 & 15 & 16 & 17 & 18 & 19 & 20 \\
21 & 22 & 23 & 24 & 25 & 26 & 27 \\
28 & 29 & 30 & 31 & & & \\
\hline
\end{tabular}
\end{minipage}

\end{center}

\end{document}`,
  },
  {
      id: 58,
      title: "AAAI 2026",
      description: "AAAI 2026 conference paper template with two-column format and 7-page limit.",
      slug: "aaai-2026",
      previewUrl: "/templates/aaai-2026.pdf",
      category: "Academic",
      code: String.raw`\documentclass[letterpaper,twocolumn]{article}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
\usepackage{times}
\usepackage{helvet}
\usepackage{courier}
\usepackage[margin=0.75in]{geometry}
\usepackage{graphicx}
\usepackage{amsmath,amssymb}
\usepackage{algorithm}
\usepackage{algorithmic}
\usepackage{booktabs}
\usepackage{hyperref}
\usepackage{natbib}
\usepackage{caption}

% Sample bibliography: LaTeX writes references.bib from this block on the
% first compile. Replace the entry with your own, or delete the block and
% add your own references.bib (an existing file is never overwritten).
\begin{filecontents*}{references.bib}
@book{russell2020aima,
  author    = {Stuart Russell and Peter Norvig},
  title     = {Artificial Intelligence: A Modern Approach},
  edition   = {4th},
  publisher = {Pearson},
  year      = {2020}
}
\end{filecontents*}

% AAAI-style title formatting
\makeatletter
\renewcommand{\maketitle}{%
  \twocolumn[%
    \begin{center}
    {\LARGE\bfseries \@title \par}
    \vspace{1em}
    {\large \@author \par}
    \vspace{1.5em}
    \end{center}
  ]
}
\makeatother

\title{Title of Your AAAI 2026 Research Paper}
\author{Anonymous Submission}
\date{}

\begin{document}

\maketitle

\begin{abstract}
This is a placeholder for the abstract of your paper. The abstract should provide a concise summary of the research, including the problem statement, methodology, main results, and conclusions. It should be self-contained and generally not exceed 150 words as specified by AAAI guidelines.
\end{abstract}

\section{Introduction}
This section introduces the research problem. It should provide context, motivation, and a clear statement of the contributions. Explain why this work is important and how it advances the state of the art in artificial intelligence.

AAAI papers are limited to 7 pages of content plus additional pages for references only. This template follows the two-column format required by AAAI.

\section{Related Work}
Discuss relevant prior work in this section, citing it with \citet{russell2020aima} or \citep{russell2020aima}. Highlight the differences between your approach and existing methods. This helps position your contribution within the broader research landscape.

\section{Methodology}
Detail your proposed method, algorithm, or system architecture here. Use formal notation and provide sufficient detail for reproducibility.

\begin{algorithm}[t]
\caption{Sample Algorithm}
\label{alg:sample}
\textbf{Input}: Data set $\mathcal{D}$\\
\textbf{Output}: Trained Model $\mathcal{M}$
\begin{algorithmic}[1]
\STATE Initialize model parameters $\theta$
\WHILE{stopping criterion not met}
    \STATE Sample batch $\mathcal{B}$ from $\mathcal{D}$
    \STATE Update $\theta$ based on loss $\mathcal{L}(\mathcal{B}, \theta)$
\ENDWHILE
\STATE \textbf{return} $\theta$
\end{algorithmic}
\end{algorithm}

\section{Experiments}
Describe your experimental setup, datasets, and evaluation metrics. Present your results clearly using tables and figures.

\begin{table}[t]
\centering
\caption{Performance comparison on the test set.}
\label{tab:results}
\begin{tabular}{lcc}
\toprule
Method & Precision & Recall \\
\midrule
Baseline & 0.75 & 0.70 \\
Our Method & \textbf{0.82} & \textbf{0.78} \\
\bottomrule
\end{tabular}
\end{table}

\section{Conclusion}
Summarize the key findings of the paper and suggest directions for future work.

\section*{Acknowledgments}
Acknowledgments should be omitted for anonymous submissions.

% The official AAAI author kit ships its own .bst; plainnat is a
% TeX Live stand-in for drafting.
\bibliographystyle{plainnat}
\bibliography{references}

\end{document}`,
  },
  {
    id: 69,
    title: "Obituary",
    description: "Elegant memorial obituary template with decorative border",
    slug: "obituary",
    previewUrl: "/templates/obituary.pdf",
    category: "Other",
    code: String.raw`\documentclass[11pt]{article}
\usepackage[a5paper,margin=0.75in]{geometry}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
\usepackage{graphicx}
\usepackage{xcolor}
\usepackage{tikz}
\usepackage{parskip}
\usepackage{tgtermes}

% Colors
\definecolor{border}{RGB}{60, 60, 60}
\definecolor{accent}{RGB}{100, 80, 60}

\pagestyle{empty}

\begin{document}

% Decorative border
\begin{tikzpicture}[remember picture, overlay]
  \draw[border, line width=2pt] 
    ([shift={(0.4in,-0.4in)}]current page.north west) 
    rectangle 
    ([shift={(-0.4in,0.4in)}]current page.south east);
  \draw[border, line width=0.5pt] 
    ([shift={(0.5in,-0.5in)}]current page.north west) 
    rectangle 
    ([shift={(-0.5in,.5in)}]current page.south east);
\end{tikzpicture}

\begin{center}

% Cross symbol
{\Large \textcolor{accent}{$\dagger$}}

\vspace{0.3in}

% Title
{\fontsize{24}{28}\selectfont \textsc{In Loving Memory}}

\vspace{0.3in}

% Photo placeholder
\begin{tikzpicture}
  \draw[accent, line width=1pt] (0,0) circle (1.2in);
  \node at (0,0) {\textcolor{gray}{[Photo]}};
\end{tikzpicture}

\vspace{0.3in}

% Name
{\fontsize{20}{24}\selectfont \textbf{John William Smith}}

\vspace{0.1in}

% Dates
{\large March 15, 1945 --- December 20, 2024}

\vspace{0.1in}

{\textcolor{accent}{\rule{2in}{0.5pt}}}

\end{center}

\vspace{0.2in}

% Biography
John William Smith was born on March 15, 1945, in Springfield, Illinois, to William and Mary Smith. He was a beloved husband, father, grandfather, and friend to all who knew him.

John graduated from Springfield High School in 1963 and went on to earn his degree in Engineering from the University of Illinois. He dedicated 35 years of his career to making a difference in his community.

He married his high school sweetheart, Margaret, in 1968, and together they raised three wonderful children: Michael, Sarah, and Elizabeth.

John was known for his warm smile, generous spirit, and unwavering love for his family. He enjoyed fishing, woodworking, and spending time with his grandchildren.

\vspace{0.2in}

\begin{center}
{\textcolor{accent}{\rule{2in}{0.5pt}}}

\vspace{0.15in}

% Survivors
\textbf{Survived by:}\\
Wife Margaret Smith; Children Michael (Lisa), Sarah (David), Elizabeth (James);\\
Grandchildren Emily, Thomas, Anna, Benjamin, and Sophia

\vspace{0.2in}

% Service details
\textbf{Memorial Service}\\
December 28, 2024 at 2:00 PM\\
First United Methodist Church\\
123 Main Street, Springfield, IL

\vspace{0.15in}

{\small In lieu of flowers, donations may be made to\\
the American Heart Association}

\vspace{0.2in}

{\footnotesize \textit{\textquotedblleft To live in hearts we leave behind is not to die.\textquotedblright}}

\end{center}


\end{document}`,
  },
  {
    id: 59,
    title: "NeurIPS 2026",
    description: "NeurIPS 2026 conference paper template with 9-page limit and paper checklist.",
    slug: "neurips-2026",
    previewUrl: "/templates/neurips-2026.pdf",
    category: "Academic",
    seoTitle: "NeurIPS 2026 LaTeX Template (neurips_2026.sty) | Free",
    seoDescription:
      "NeurIPS 2026 LaTeX template that compiles in Overleaf and Octree, with the neurips_2026.sty options, NeurIPS format requirements and the paper checklist.",
    code: String.raw`\documentclass[11pt]{article}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
\usepackage[margin=1in]{geometry}
\usepackage{times}
\usepackage{hyperref}
\usepackage{url}
\usepackage{booktabs}
\usepackage{amsfonts,amsmath,amssymb}
\usepackage{nicefrac}
\usepackage{microtype}
\usepackage{xcolor}
\usepackage{graphicx}
\usepackage{natbib}

% NeurIPS-style formatting
\setlength{\parindent}{0pt}
\setlength{\parskip}{0.5em}

\title{NeurIPS 2026 Submission Template}
\author{
  David S.~Hippocampus\thanks{Use footnote for providing further information about author.} \\
  Department of Computer Science\\
  Cranberry-Lemon University\\
  Pittsburgh, PA 15213 \\
  \texttt{hippo@cs.cranberry-lemon.edu}
}
\date{}

\begin{document}

\maketitle

\begin{abstract}
The abstract paragraph should be indented and provide a concise summary of your contributions. NeurIPS papers are limited to 9 pages of main content, with unlimited pages for references and supplementary checklist. Your submission must include the mandatory NeurIPS Paper Checklist.
\end{abstract}

\section{Introduction}

Please read the NeurIPS 2026 submission instructions carefully. Papers that exceed the page limit or violate formatting guidelines will be desk-rejected.

\section{Related Work}

Discuss relevant prior work and position your contributions within the existing literature.

\section{Method}

Describe your proposed approach in detail. Use mathematical notation where appropriate:
\begin{equation}
\mathcal{L}(\theta) = \mathbb{E}_{x \sim p_{\text{data}}}[\log p_\theta(x)]
\end{equation}

\section{Experiments}

Present your experimental results with appropriate baselines and ablation studies.

\begin{table}[h]
\centering
\caption{Experimental results on benchmark datasets.}
\begin{tabular}{lcc}
\toprule
Method & Accuracy & F1 Score \\
\midrule
Baseline & 85.2 & 84.1 \\
Ours & \textbf{91.3} & \textbf{90.7} \\
\bottomrule
\end{tabular}
\end{table}

\section{Conclusion}

Summarize your contributions and discuss future directions.

\bibliographystyle{plainnat}
\bibliography{references}

\appendix
\section*{NeurIPS Paper Checklist}

\begin{enumerate}
\item \textbf{Claims:} Do the main claims accurately reflect the paper's contributions? \textbf{[Yes]}
\item \textbf{Limitations:} Did you describe the limitations of your work? \textbf{[Yes]}
\item \textbf{Broader Impact:} Did you discuss potential negative societal impacts? \textbf{[N/A]}
\item \textbf{Theory:} Did you state all assumptions of theoretical results? \textbf{[Yes]}
\item \textbf{Experiments:} Did you include code and data for reproducibility? \textbf{[Yes]}
\item \textbf{Compute:} Did you report computational resources used? \textbf{[Yes]}
\end{enumerate}

\end{document}`,
  },
  {
    id: 60,
    title: "ICML 2026",
    description: "ICML 2026 conference paper template with two-column format and 8-page limit.",
    slug: "icml-2026",
    previewUrl: "/templates/icml-2026.pdf",
    category: "Academic",
    code: String.raw`\documentclass[10pt,twocolumn]{article}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
\usepackage[margin=0.75in]{geometry}
\usepackage{times}
\usepackage{microtype}
\usepackage{graphicx}
\usepackage{subfigure}
\usepackage{booktabs}
\usepackage{hyperref}
\usepackage{amsmath,amssymb}
\usepackage{algorithm}
\usepackage{algorithmic}

% ICML-style title
\makeatletter
\renewcommand{\maketitle}{%
  \twocolumn[%
    \begin{center}
    {\LARGE\bfseries \@title \par}
    \vspace{0.5em}
    {\large \@author \par}
    \vspace{1em}
    \end{center}
  ]
}
\makeatother

\title{ICML 2026 Submission Template}
\author{
  Firstname Lastname$^{1*}$ \quad Firstname Lastname$^{1,2*}$ \quad Firstname Lastname$^{2}$\\[0.5em]
  $^1$Department of XXX, University of YYY \\
  $^2$Company Name, Location \\
  \texttt{first.last@institution.edu}\\
  {\small $^*$Equal contribution}
}
\date{}

\begin{document}

\maketitle

\begin{abstract}
This document provides a basic paper template and submission guidelines for ICML 2026. Abstracts must be a single paragraph, ideally between 4--6 sentences long. The main text is limited to 8 pages, with unlimited pages for references and appendices.
\end{abstract}

\section{Introduction}

ICML (International Conference on Machine Learning) is a premier venue for machine learning research. This template follows the two-column format used by ICML.

\section{Related Work}

Discuss relevant prior work and how your contributions differ from existing approaches.

\section{Method}

Describe your proposed method in detail. ICML papers should include sufficient technical depth:

\begin{equation}
\min_{\theta} \mathcal{L}(\theta) = \frac{1}{n}\sum_{i=1}^{n} \ell(f_\theta(x_i), y_i) + \lambda \|\theta\|_2^2
\end{equation}

\section{Experiments}

Present comprehensive experimental results:

\begin{table}[t]
\centering
\caption{Results on benchmark datasets.}
\begin{tabular}{lcc}
\toprule
Method & Dataset A & Dataset B \\
\midrule
Baseline & 78.3 & 82.1 \\
Prior Work & 81.2 & 84.5 \\
Ours & \textbf{85.7} & \textbf{88.2} \\
\bottomrule
\end{tabular}
\end{table}

\section{Accessibility \& Reproducibility}

For reproducibility, we encourage linking to an anonymized code repository (e.g., Anonymous GitHub) during review.

\section{Conclusion}

Summarize contributions and discuss future directions.

\bibliographystyle{plain}
\bibliography{references}

\end{document}`,
  },
  {
    id: 61,
    title: "ICLR 2026",
    description: "ICLR 2026 conference paper template with reproducibility statement.",
    slug: "iclr-2026",
    previewUrl: "/templates/iclr-2026.pdf",
    category: "Academic",
    code: String.raw`\documentclass[11pt]{article}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
\usepackage[margin=1in]{geometry}
\usepackage{times}
\usepackage{hyperref}
\usepackage{url}
\usepackage{amsmath,amssymb,amsfonts}
\usepackage{graphicx}
\usepackage{booktabs}
\usepackage{natbib}

\title{ICLR 2026 Conference Submission Template}
\author{
  Antiquark\thanks{Use footnote for providing further information about author---\emph{not} for acknowledging funding agencies.} \\
  Department of Computer Science\\
  Cranberry-Lemon University\\
  Pittsburgh, PA 15213, USA \\
  \texttt{antiquark@cs.cranberry-lemon.edu} \\
  \and
  Ji Q. Ren \quad Yevgeny LeNet \\
  Department of Computational Neuroscience \\
  University of the Witwatersrand \\
  Johannesburg, South Africa \\
  \texttt{\{robot,net\}@wits.ac.za}
}
\date{}

\begin{document}

\maketitle

\begin{abstract}
The abstract paragraph should provide a concise summary of your paper. ICLR submissions are processed through OpenReview, enabling open and transparent peer review. This template follows the standard single-column format for ICLR conference papers.
\end{abstract}

\section{Introduction}

ICLR (International Conference on Learning Representations) focuses on deep learning and representation learning research. Submissions are reviewed through OpenReview with public discussions.

\section{Related Work}

Position your work within the existing literature on representation learning and deep learning.

\section{Method}

Describe your proposed approach:
\begin{equation}
h^{(l+1)} = \sigma\left(W^{(l)} h^{(l)} + b^{(l)}\right)
\end{equation}

\section{Experiments}

Present your experimental results with appropriate baselines.

\begin{table}[h]
\centering
\caption{Experimental comparison.}
\begin{tabular}{lcc}
\toprule
Model & Accuracy & Parameters \\
\midrule
Baseline & 92.1 & 11M \\
Ours & \textbf{94.8} & 12M \\
\bottomrule
\end{tabular}
\end{table}

\section{Conclusion}

Summarize your contributions and discuss future directions.

\section*{Reproducibility Statement}
Authors are encouraged to include a statement of reproducibility. We provide code at \url{https://anonymous.github.io/repo} and detail all hyperparameters in Appendix A.

\bibliographystyle{plainnat}
\bibliography{references}

\end{document}`,
  },
  {
    id: 62,
    title: "CVPR 2026",
    description: "CVPR 2026 computer vision conference paper template with two-column format.",
    slug: "cvpr-2026",
    previewUrl: "/templates/cvpr-2026.pdf",
    category: "Academic",
    code: String.raw`\documentclass[10pt,twocolumn,letterpaper]{article}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
\usepackage[margin=0.75in]{geometry}
\usepackage{times}
\usepackage{graphicx}
\usepackage{amsmath,amssymb}
\usepackage{booktabs}
\usepackage{xcolor}
\usepackage{hyperref}

\title{\Large\bfseries CVPR 2026 Author Guidelines}
\author{First Author$^1$ \and Second Author$^2$ \\[0.5em]
$^1$Institution1, firstauthor@i1.org \\
$^2$Institution2, secondauthor@i2.org}
\date{}

\begin{document}
\maketitle

\begin{abstract}
This template provides formatting guidelines for CVPR 2026 submissions. The abstract should summarize the problem, approach, key results, and contributions of your paper in approximately 150 words.
\end{abstract}

\section{Introduction}

CVPR (Conference on Computer Vision and Pattern Recognition) is a premier venue for computer vision research. Papers must not exceed 8 pages in length, excluding references.

\section{Related Work}

Discuss relevant prior work in computer vision, image processing, and related areas.

\section{Method}

Describe your approach with sufficient detail for reproducibility:
$$\mathcal{L}_{total} = \mathcal{L}_{cls} + \lambda_{box}\mathcal{L}_{box} + \lambda_{mask}\mathcal{L}_{mask}$$

\section{Experiments}

Present comprehensive results on standard benchmarks:

\begin{table}[h]
\centering
\caption{Results on COCO val2017.}
\begin{tabular}{lccc}
\toprule
Method & AP & AP$_{50}$ & AP$_{75}$ \\
\midrule
Baseline & 38.2 & 58.1 & 41.3 \\
Ours & \textbf{42.7} & \textbf{63.4} & \textbf{46.2} \\
\bottomrule
\end{tabular}
\end{table}

\section{Compute and Environmental Impact}

All submissions must include a statement on compute resources used. We used 8 NVIDIA A100 GPUs for 72 hours.

\section{Conclusion}

Summarize your contributions and discuss limitations and future work.

\bibliographystyle{plain}
\bibliography{references}

\end{document}`,
  },
  {
    id: 63,
    title: "ECCV 2026",
    description: "ECCV 2026 European Conference on Computer Vision paper template.",
    slug: "eccv-2026",
    previewUrl: "/templates/eccv-2026.pdf",
    category: "Academic",
    code: String.raw`\documentclass[11pt]{article}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
\usepackage[margin=1in]{geometry}
\usepackage{times}
\usepackage{graphicx}
\usepackage{amsmath,amssymb}
\usepackage{booktabs}
\usepackage{hyperref}

\title{\Large\bfseries ECCV 2026 Submission Template}
\author{First Author$^{1}$ \and Second Author$^{2,3}$ \and Third Author$^{3}$ \\[0.5em]
$^1$Princeton University, Princeton NJ, USA \\
$^2$Springer Heidelberg, Germany \\
$^3$ABC Institute, Heidelberg, Germany \\
\texttt{\{first,second,third\}@example.com}}
\date{}

\begin{document}
\maketitle

\begin{abstract}
The abstract should summarize the paper in 150--250 words. ECCV follows the Springer LNCS single-column format with a 14-page limit excluding references.

\textbf{Keywords:} Computer Vision, Machine Learning, ECCV
\end{abstract}

\section{Introduction}

ECCV (European Conference on Computer Vision) is a premier venue for computer vision research, held biennially. This template provides a starting point for ECCV 2026 submissions.

\section{CVPR-to-ECCV Migration}

Authors re-submitting from CVPR should note that ECCV uses a single-column format. Figures previously designed for two-column layouts may need rescaling.

\section{Method}

Describe your proposed approach with mathematical formulation:
$$f(x) = \text{softmax}(W_2 \cdot \text{ReLU}(W_1 x + b_1) + b_2)$$

\section{Experiments}

Present experimental results with proper baselines:

\begin{table}[h]
\centering
\caption{Comparison with state-of-the-art methods.}
\begin{tabular}{lcc}
\toprule
Method & mAP & FPS \\
\midrule
Baseline & 45.2 & 30 \\
Prior Work & 48.7 & 25 \\
Ours & \textbf{52.3} & 28 \\
\bottomrule
\end{tabular}
\end{table}

\section{Conclusion}

Summarize contributions and future directions.

\bibliographystyle{plain}
\bibliography{references}

\end{document}`,
  },
  {
    id: 64,
    title: "ICRA 2026",
    description: "IEEE ICRA 2026 robotics conference paper template with two-column format.",
    slug: "icra-2026",
    previewUrl: "/templates/icra-2026.pdf",
    category: "Academic",
    code: String.raw`\documentclass[letterpaper, 10pt, conference]{IEEEtran}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
\usepackage{times}
\usepackage{graphicx}
\usepackage{amsmath,amssymb}
\usepackage{booktabs}
\usepackage{hyperref}

% Sample bibliography: LaTeX writes references.bib from this block on the
% first compile. Replace the entry with your own, or delete the block and
% add your own references.bib (an existing file is never overwritten).
\begin{filecontents*}{references.bib}
@book{siciliano2016handbook,
  editor    = {Bruno Siciliano and Oussama Khatib},
  title     = {Springer Handbook of Robotics},
  edition   = {2nd},
  publisher = {Springer},
  year      = {2016}
}
\end{filecontents*}

\title{\LARGE \bf ICRA 2026 Paper Title}
\author{Author 1$^{1}$ and Author 2$^{2}$
\thanks{$^{1}$A. Author is with Faculty of Electrical Engineering,
University of Twente, Netherlands. {\tt\small albert.author@example.net}}
\thanks{$^{2}$B. Researcher is with Dept. of Electrical Engineering,
Wright State University, USA. {\tt\small b.researcher@example.org}}}

\begin{document}
\maketitle
\thispagestyle{empty}
\pagestyle{empty}

\begin{abstract}
ICRA (IEEE International Conference on Robotics and Automation) is the premier robotics conference. This template follows IEEE conference formatting guidelines with a 6-page limit plus up to 2 optional extra pages.
\end{abstract}

\section{Introduction}

The page limit for ICRA is typically 6 pages, with an option to pay for up to 2 extra pages. Submissions are checked by PaperPlaza for margin compliance.

\section{Related Work}

Discuss relevant prior work in robotics, automation, and related fields~\cite{siciliano2016handbook}.

\section{Methodology}

Present your approach with appropriate formalism:
$$\tau = J^T(q) F$$
where $\tau$ is the joint torque, $J$ is the Jacobian, and $F$ is the end-effector force.

\section{Experiments}

Present experimental validation:

\begin{table}[h]
\centering
\caption{Experimental Results}
\begin{tabular}{lcc}
\toprule
Method & Success Rate & Avg. Time (s) \\
\midrule
Baseline & 72\% & 15.3 \\
Ours & \textbf{91\%} & \textbf{8.7} \\
\bottomrule
\end{tabular}
\end{table}

\section{Conclusions}

Summarize contributions and discuss future extensions.

\bibliographystyle{IEEEtran}
\bibliography{references}

\end{document}`,
  },
  {
    id: 65,
    title: "ACM CHI 2026",
    description: "Official ACM CHI 2026 submission template configured for single-column review format (TAPS compatible).",
    slug: "acm-chi-2026",
    previewUrl: "/templates/acm-chi-2026.pdf",
    category: "Academic",
    code: `\\documentclass[manuscript,review,anonymous]{acmart}

%%
%% \\BibTeX command to typeset BibTeX logo in the docs
\\AtBeginDocument{%
  \\providecommand\\BibTeX{{%
    \\normalfont B\\kern-0.5em{\\scshape i\\kern-0.25em b}\\kern-0.8em\\TeX}}}

% Sample bibliography: LaTeX writes sample-base.bib from this block on the
% first compile. Replace the entry with your own, or delete the block and
% add your own sample-base.bib (an existing file is never overwritten).
\\begin{filecontents*}{sample-base.bib}
@book{norman2013design,
  author    = {Don Norman},
  title     = {The Design of Everyday Things},
  edition   = {Revised and expanded},
  publisher = {Basic Books},
  address   = {New York, NY},
  year      = {2013}
}
\\end{filecontents*}

%% \\title{The Name of the Title is Hope}
\\title{ACM CHI 2026 Submission Template}

\\author{First Author}
\\email{first.author@institution.edu}
\\affiliation{%
  \\institution{Institution Name}
  \\city{City}
  \\country{Country}
}

\\begin{document}

\\begin{abstract}
The abstract should provide a concise summary of the research.
\\end{abstract}

%%
%% The code below is generated by the tool at http://dl.acm.org/ccs.cfm.
%% Please copy and paste the code instead of the example below.
%%
\\begin{CCSXML}
<ccs2012>
 <concept>
  <concept_id>10010520.10010553.10010562</concept_id>
  <concept_desc>Computer systems organization~Embedded systems</concept_desc>
  <concept_significance>500</concept_significance>
 </concept>
</ccs2012>
\\end{CCSXML}

\\ccsdesc[500]{Computer systems organization~Embedded systems}

\\keywords{datasets, neural networks, gaze detection, text tagging}

\\maketitle

\\section{Introduction}
CHI 2026 uses the single-column ACM template for review. This format is TAPS-ready. Cite related work with \\citet{norman2013design} or \\cite{norman2013design}.

\\section{Accessibility Safe Mode}
Please ensure all figures have descriptions for accessibility.
% Example:
% \\Description{A description of the figure for screen readers.}

\\bibliographystyle{ACM-Reference-Format}
\\bibliography{sample-base}

\\end{document}`,
  },
  {
    id: 66,
    title: "WWW 2026",
    description: "The Web Conference (WWW) 2026 template with mandatory relevance to the web section.",
    slug: "www-2026",
    previewUrl: "/templates/www-2026.pdf",
    category: "Academic",
    code: `% Sample bibliography: written to references.bib only if that file does not
% exist yet. Upload your own references.bib and delete this block.
\\begin{filecontents*}{references.bib}
@inproceedings{doe2025,
  author  = {Doe, Alex and Roe, Sam},
  title   = {Measuring the Web at Scale},
  booktitle = {Proceedings of the ACM Web Conference 2025},
  year    = {2025},
  pages   = {1--12}
}
\\end{filecontents*}
\\documentclass[sigconf,anonymous]{acmart}

\\title{The Web Conference 2026 Submission}

\\author{First Author}
\\affiliation{%
  \\institution{Institution Name}
  \\city{City}
  \\country{Country}
}
\\email{first.author@institution.edu}

\\begin{document}

\\begin{abstract}
Abstract goes here.
\\end{abstract}

\\maketitle

\\section{Introduction}
Unlike CHI, The Web Conference uses the double-column format for review. Cite related work as usual~\\cite{doe2025}.

\\section{Relevance to the Web}
\\textbf{Mandatory Section:} Please explicitly state how your work is relevant to the Web. This is a requirement for the Research Track.

\\bibliographystyle{ACM-Reference-Format}
\\bibliography{references}

\\end{document}`,
  },
  {
    id: 67,
    title: "ACL 2026",
    description: "ACL 2026 NLP conference paper template with two-column format and mandatory limitations section.",
    slug: "acl-2026",
    previewUrl: "/templates/acl-2026.pdf",
    category: "Academic",
    code: String.raw`\documentclass[11pt,twocolumn]{article}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
\usepackage[margin=0.75in]{geometry}
\usepackage{times}
\usepackage{latexsym}
\usepackage{microtype}
\usepackage{amsmath,amssymb}
\usepackage{graphicx}
\usepackage{booktabs}
\usepackage{hyperref}
\usepackage{natbib}

\title{\Large\bfseries ACL 2026 Submission Template}
\author{First Author$^1$ \and Second Author$^2$ \\[0.5em]
$^1$Affiliation 1, email@domain \\
$^2$Affiliation 2, email@domain}
\date{}

\begin{document}
\maketitle

\begin{abstract}
This document provides a template for ACL 2026 submissions. ACL is a premier venue for computational linguistics and natural language processing research. The abstract should concisely describe your problem, approach, and key results.
\end{abstract}

\section{Introduction}

ACL 2026 submissions should follow the ARR (ACL Rolling Review) unified style. The page limit is 8 pages for long papers and 4 pages for short papers, excluding references.

\section{Related Work}

Discuss relevant prior work in NLP and computational linguistics.

\section{Method}

Describe your approach:
$$P(y|x) = \frac{\exp(f(x,y))}{\sum_{y'} \exp(f(x,y'))}$$

\section{Experiments}

Present results on standard NLP benchmarks:

\begin{table}[h]
\centering
\caption{Results on GLUE benchmark.}
\begin{tabular}{lcc}
\toprule
Model & MNLI & SST-2 \\
\midrule
BERT & 84.6 & 93.5 \\
Ours & \textbf{87.2} & \textbf{95.1} \\
\bottomrule
\end{tabular}
\end{table}

\section{Conclusion}

Summarize your contributions.

\section*{Limitations}

\textbf{Mandatory Section:} You must include a section about the limitations of your work. This section does not count towards the page limit.

\section*{Ethics Statement}

Scientific work published at ACL 2026 must adhere to the ACL Ethics Policy.

\bibliographystyle{plainnat}
\bibliography{references}

\end{document}`,
  },
  {
    id: 68,
    title: "Interspeech 2026",
    description: "Interspeech 2026 speech and language processing conference paper template.",
    slug: "interspeech-2026",
    previewUrl: "/templates/interspeech-2026.pdf",
    category: "Academic",
    code: String.raw`\documentclass[a4paper,11pt,twocolumn]{article}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
\usepackage[margin=0.75in]{geometry}
\usepackage{times}
\usepackage{amsmath,amssymb}
\usepackage{graphicx}
\usepackage{booktabs}
\usepackage{hyperref}

% Interspeech-style title
\makeatletter
\renewcommand{\maketitle}{%
  \twocolumn[%
    \begin{center}
    {\Large\bfseries \@title \par}
    \vspace{0.5em}
    {\normalsize \@author \par}
    \vspace{0.3em}
    {\small \@date \par}
    \vspace{1em}
    \end{center}
  ]
}
\makeatother

\title{Interspeech 2026 Submission Template}
\author{
  Author Name$^1$, Co-author Name$^2$ \\
  $^1$Author Affiliation \\
  $^2$Co-author Affiliation \\
  \texttt{author@university.edu}
}
\date{}

\begin{document}

\maketitle

\begin{abstract}
The abstract should be 100 to 200 words and provide a concise summary of your paper. Interspeech is the world's largest conference on speech and language processing, covering topics from speech recognition to synthesis and spoken language understanding.
\end{abstract}

\noindent\textbf{Index Terms}: speech recognition, human-computer interaction, computational paralinguistics

\section{Introduction}

The paper layout should be a maximum of 4 pages for technical content, plus up to 2 pages for references only. Interspeech covers a wide range of topics in speech science and technology.

\section{Related Work}

Discuss relevant prior work in speech processing, recognition, and synthesis.

\section{Method}

Describe your approach:
\begin{equation}
y(t) = \sum_{k=1}^{K} a_k \sin(2\pi f_k t + \phi_k)
\end{equation}

\section{Experiments}

Present experimental results:

\begin{table}[t]
\centering
\caption{Word Error Rate (WER) on LibriSpeech.}
\begin{tabular}{lcc}
\toprule
Model & test-clean & test-other \\
\midrule
Baseline & 3.2 & 7.8 \\
Ours & \textbf{2.4} & \textbf{5.9} \\
\bottomrule
\end{tabular}
\end{table}

\section{Multimedia Appendix}

This template includes structure for citing audio samples. Please ensure all URLs linked here are anonymized for review: \url{https://anonymous-demo.github.io/}

\section{Conclusions}

Summary of the work and future directions.

\bibliographystyle{IEEEtran}
\bibliography{references}

\end{document}`,
  },

  {
    id: 70,
    title: "Interactive Flashcard / Redacted Quiz",
    description: "Click-to-reveal study guide with hidden answers - perfect for self-testing",
    slug: "interactive-flashcard",
    previewUrl: "/templates/interactive-flashcard.pdf",
    category: "Education",
    seoTitle: "Interactive Flashcard & Redacted Quiz LaTeX Template",
    code: String.raw`%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
% INTERACTIVE FLASHCARD TEMPLATE
% Click black boxes to reveal answers. Click again to hide.
% Works in: Evince, Okular, Chrome, Firefox PDF viewers
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%

\documentclass{article}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
\usepackage[margin=1in]{geometry}
\usepackage{xcolor}
\usepackage{amsmath, amssymb}
\usepackage{hyperref}
\usepackage[tikz]{ocgx2}

\usetikzlibrary{calc, fit}

\hypersetup{colorlinks=true, linkcolor=blue}

% Define accent color
\definecolor{accent}{RGB}{0, 102, 204}

% The reversible reveal command 
\newsavebox{\revspoilerbox}
\newcommand{\reveal}[2]{%
    \sbox{\revspoilerbox}{#2}%
    \begin{tikzpicture}[baseline=(hidden_text.base)]
        \node[inner sep=0pt] (hidden_text) {\usebox{\revspoilerbox}};
        \node[inner sep=0pt] at (hidden_text) {%
            \switchocg{#1}{%
                \begin{tikzpicture}
                    \begin{ocg}{shutter}{#1}{on}
                        \node[fill=black, rounded corners=2pt, fit=(hidden_text), inner sep=2pt] {};
                    \end{ocg}
                    \begin{ocg}{trigger}{#1_trigger}{on}
                         \node[fill=white, opacity=0, fit=(hidden_text), inner sep=2pt] {};
                    \end{ocg}
                \end{tikzpicture}%
            }%
        };
    \end{tikzpicture}%
}

\begin{document}

\begin{center}
{\LARGE \textbf{World History: Quick Review}}\\[0.3cm]
{\large Interactive Study Guide}
\end{center}

\vspace{0.3cm}

\noindent\textit{Instructions: Click any black box to reveal the answer. Click the revealed text again to hide it.}

\vspace{0.5cm}

\section*{Ancient Civilizations}

\noindent \textbf{1. The Great Pyramid of Giza was built for which pharaoh?}\\
Answer: \reveal{q1}{Pharaoh Khufu (also known as Cheops)}

\vspace{0.3cm}

\noindent \textbf{2. What year did the Roman Empire officially fall?}\\
Answer: \reveal{q2}{476 AD}

\vspace{0.3cm}

\noindent \textbf{3. The ancient city of Babylon was located in modern-day:}\\
Answer: \reveal{q3}{Iraq}

\vspace{0.5cm}

\section*{Medieval Period}

\noindent \textbf{4. The Magna Carta was signed in which year?}\\
Answer: \reveal{q4}{1215}

\vspace{0.3cm}

\noindent \textbf{5. Who led the Norman conquest of England?}\\
Answer: \reveal{q5}{William the Conqueror}

\vspace{0.3cm}

\noindent \textbf{6. The Black Death killed approximately what percentage of Europe's population?}\\
Answer: \reveal{q6}{30-60\% (roughly one-third to one-half)}

\vspace{0.5cm}

\section*{Key Formulas}

\noindent \textbf{Population Growth Rate:}
\[ r = \frac{\text{\reveal{f1}{$N_t - N_0$}}}{N_0 \times t} \times 100 \]

\vspace{0.3cm}

\noindent \textbf{GDP per Capita:}
\[ \text{GDP per capita} = \frac{\text{\reveal{f2}{Total GDP}}}{\text{\reveal{f3}{Population}}} \]

\vspace{0.5cm}

\section*{Vocabulary}

\begin{itemize}
    \item \textbf{Feudalism}: \reveal{v1}{A hierarchical system of land ownership and duties}
    \item \textbf{Renaissance}: \reveal{v2}{Period of cultural rebirth in Europe (14th-17th century)}
    \item \textbf{Imperialism}: \reveal{v3}{Policy of extending a nation's power through colonization}
    \item \textbf{Reformation}: \reveal{v4}{16th-century religious movement that led to Protestantism}
\end{itemize}

\vspace{0.5cm}

\begin{center}
\textit{Tip: Use this template to create your own study guides!}
\end{center}

\end{document}`,
  },
  {
    id: 71,
    title: "Jake's Resume",
    description: "Clean, ATS-friendly single-column resume template",
    slug: "jakes-resume",
    previewUrl: "/templates/jakes-resume.pdf",
    category: "Resume & CV",
    seoTitle: "Jake's Resume Template for LaTeX & Overleaf | Free Download",
    seoDescription:
      "Jake's Resume: the free, MIT-licensed LaTeX resume by Jake Gutierrez. Overleaf-compatible. Preview the PDF, open it in Octree or Overleaf, and pass ATS.",
    code: String.raw`%-------------------------
% Resume in Latex
% Author : Jake Gutierrez
% Based off of: https://github.com/sb2nov/resume
% License : MIT
%------------------------

\documentclass[letterpaper,11pt]{article}

\usepackage{latexsym}
\usepackage[empty]{fullpage}
\usepackage{titlesec}
\usepackage{marvosym}
\usepackage[usenames,dvipsnames]{color}
\usepackage{verbatim}
\usepackage{enumitem}
\usepackage[hidelinks]{hyperref}
\usepackage{fancyhdr}
\usepackage[english]{babel}
\usepackage{tabularx}
\input{glyphtounicode}

%----------FONT OPTIONS----------
% sans-serif
% \usepackage[sfdefault]{FiraSans}
% \usepackage[sfdefault]{roboto}
% \usepackage[sfdefault]{noto-sans}
% \usepackage[default]{sourcesanspro}

% serif
% \usepackage{CormorantGaramond}
% \usepackage{charter}

\pagestyle{fancy}
\fancyhf{} % clear all header and footer fields
\fancyfoot{}
\renewcommand{\headrulewidth}{0pt}
\renewcommand{\footrulewidth}{0pt}

% Adjust margins
\addtolength{\oddsidemargin}{-0.5in}
\addtolength{\evensidemargin}{-0.5in}
\addtolength{\textwidth}{1in}
\addtolength{\topmargin}{-.5in}
\addtolength{\textheight}{1.0in}

\urlstyle{same}

\raggedbottom
\raggedright
\setlength{\tabcolsep}{0in}

% Sections formatting
\titleformat{\section}{
  \vspace{-4pt}\scshape\raggedright\large
}{}{0em}{}[\color{black}\titlerule \vspace{-5pt}]

% Ensure that generate pdf is machine readable/ATS parsable
\pdfgentounicode=1

%-------------------------
% Custom commands
\newcommand{\resumeItem}[1]{
  \item\small{
    {#1 \vspace{-2pt}}
  }
}

\newcommand{\resumeSubheading}[4]{
  \vspace{-2pt}\item
    \begin{tabular*}{0.97\textwidth}[t]{l@{\extracolsep{\fill}}r}
      \textbf{#1} & #2 \\
      \textit{\small#3} & \textit{\small #4} \\
    \end{tabular*}\vspace{-7pt}
}

\newcommand{\resumeSubSubheading}[2]{
    \item
    \begin{tabular*}{0.97\textwidth}{l@{\extracolsep{\fill}}r}
      \textit{\small#1} & \textit{\small #2} \\
    \end{tabular*}\vspace{-7pt}
}

\newcommand{\resumeProjectHeading}[2]{
    \item
    \begin{tabular*}{0.97\textwidth}{l@{\extracolsep{\fill}}r}
      \small#1 & #2 \\
    \end{tabular*}\vspace{-7pt}
}

\newcommand{\resumeSubItem}[1]{\resumeItem{#1}\vspace{-4pt}}

\renewcommand\labelitemii{$\vcenter{\hbox{\tiny$\bullet$}}$}

\newcommand{\resumeSubHeadingListStart}{\begin{itemize}[leftmargin=0.15in, label={}]}
\newcommand{\resumeSubHeadingListEnd}{\end{itemize}}
\newcommand{\resumeItemListStart}{\begin{itemize}}
\newcommand{\resumeItemListEnd}{\end{itemize}\vspace{-5pt}}

%-------------------------------------------
%%%%%%  RESUME STARTS HERE  %%%%%%%%%%%%%%%%%%%%%%%%%%%%

\begin{document}

%----------HEADING----------
\begin{center}
    \textbf{\Huge \scshape Your Name} \\ \vspace{1pt}
    \small 123-456-7890 $|$ \href{mailto:your.email@example.com}{\underline{your.email@example.com}} $|$ 
    \href{https://linkedin.com/in/yourprofile}{\underline{linkedin.com/in/yourprofile}} $|$
    \href{https://github.com/yourusername}{\underline{github.com/yourusername}}
\end{center}

%-----------EDUCATION-----------
\section{Education}
  \resumeSubHeadingListStart
    \resumeSubheading
      {University Name}{City, State}
      {Bachelor of Science in Computer Science}{Sep. 20XX -- May 20XX}
  \resumeSubHeadingListEnd

%-----------EXPERIENCE-----------
\section{Experience}
  \resumeSubHeadingListStart

    \resumeSubheading
      {Software Engineer}{Jan. 20XX -- Present}
      {Company Name}{City, State}
      \resumeItemListStart
        \resumeItem{Developed and maintained scalable web applications using React, Node.js, and PostgreSQL}
        \resumeItem{Collaborated with cross-functional teams to design and implement new features}
        \resumeItem{Improved application performance by 40\% through code optimization and caching strategies}
      \resumeItemListEnd

    \resumeSubheading
      {Software Engineering Intern}{May 20XX -- Aug. 20XX}
      {Another Company}{City, State}
      \resumeItemListStart
        \resumeItem{Built RESTful APIs and microservices using Python and Flask}
        \resumeItem{Implemented automated testing pipelines reducing bug reports by 25\%}
        \resumeItem{Participated in code reviews and agile development practices}
      \resumeItemListEnd

  \resumeSubHeadingListEnd

%-----------PROJECTS-----------
\section{Projects}
    \resumeSubHeadingListStart
      \resumeProjectHeading
          {\textbf{Project Name} $|$ \emph{React, Node.js, MongoDB}}{Jan. 20XX -- Present}
          \resumeItemListStart
            \resumeItem{Developed a full-stack web application with user authentication and real-time features}
            \resumeItem{Implemented CI/CD pipeline using GitHub Actions for automated testing and deployment}
          \resumeItemListEnd
      \resumeProjectHeading
          {\textbf{Another Project} $|$ \emph{Python, TensorFlow, AWS}}{Sep. 20XX -- Dec. 20XX}
          \resumeItemListStart
            \resumeItem{Built a machine learning model for image classification with 95\% accuracy}
            \resumeItem{Deployed the model as a serverless API using AWS Lambda}
          \resumeItemListEnd
    \resumeSubHeadingListEnd

%-----------TECHNICAL SKILLS-----------
\section{Technical Skills}
 \begin{itemize}[leftmargin=0.15in, label={}]
    \small{\item{
     \textbf{Languages}{: JavaScript, TypeScript, Python, Java, SQL, HTML/CSS} \\
     \textbf{Frameworks}{: React, Node.js, Express, Django, Spring Boot} \\
     \textbf{Developer Tools}{: Git, Docker, Kubernetes, AWS, VS Code, IntelliJ} \\
     \textbf{Libraries}{: pandas, NumPy, TensorFlow, Redux, Material-UI}
    }}
 \end{itemize}

%-------------------------------------------
\end{document}`,
  },
  {
    id: 72,
    title: "APA Title Page",
    description: "APA 7th edition student title page (cover page) with course, instructor and due date fields",
    slug: "apa-title-page",
    previewUrl: "/templates/apa-title-page.pdf",
    category: "Academic",
    seoTitle: "APA Title Page Generator & Template (7th Edition)",
    seoDescription:
      "Free APA 7 title page template in LaTeX: fill in title, author, course, instructor and due date, compile and download the PDF. Student and professional.",
    code: String.raw`% APA 7th Edition Title Page (Student Paper)
% ------------------------------------------
% This template uses the apa7 class in STUDENT mode (stu), which produces
% the title page required for coursework: title, author, affiliation,
% course, instructor and due date, plus the running page number.
%
% To switch to the PROFESSIONAL (manuscript) title page instead:
%   1. Change the class option  stu  to  man
%   2. Add a running head:        \shorttitle{SHORT TITLE IN CAPS}
%   3. Replace \author / \authorsaffiliations with the multi-author forms:
%        \authorsnames[1,2]{First Author, Second Author}
%        \authorsaffiliations{{Department, University One},
%                             {Department, University Two}}
%   4. Add an author note:        \authornote{Correspondence: ...}
%   5. Remove \course, \professor and \duedate (student-only fields)
%   6. Optionally add \abstract{...} and \keywords{...} before \begin{document}

\documentclass[stu,12pt,donotrepeattitle,floatsintext]{apa7}

\usepackage[american]{babel}
\usepackage{csquotes}

% --- Title page fields (student mode) ---
\title{The Effect of Sleep Duration on Memory Consolidation in Undergraduates}
\author{First Last}
\authorsaffiliations{{Department of Psychology, Example University}}
\course{PSY 101: Introduction to Psychology}
\professor{Dr. Jane Smith}
\duedate{\today}

\begin{document}

\maketitle

\section{Introduction}

Begin your paper here. In APA 7th edition student papers the body starts on a new page after the title page, is double spaced, and uses a 12-point font with one-inch margins on all sides. Replace this placeholder text with your introduction, which should state the research problem, summarize relevant prior work, and end with the purpose or hypotheses of the current paper.

\subsection{Background}

Use second-level headings to organize the introduction into subsections. Cite sources in the text using author--date format, for example (Author, 2023), and list every cited work in the reference list at the end of the paper.

\section{Method}

Describe the participants, materials, and procedure in enough detail that another researcher could replicate the study.

\section{Results}

Report the findings, including descriptive statistics and the results of any inferential tests.

\section{Discussion}

Interpret the results in light of the hypotheses, note limitations, and suggest directions for future research.

\end{document}`,
  },
  {
    id: 73,
    title: "Harvard Resume",
    description: "Harvard-style one-page bullet resume with Education, Experience, Leadership and Skills sections",
    slug: "harvard-resume",
    previewUrl: "/templates/harvard-resume.pdf",
    category: "Resume & CV",
    seoTitle: "Harvard Resume Template (LaTeX) | Free Download & Preview",
    seoDescription:
      "Free Harvard resume template in LaTeX: the classic Harvard format bullet resume with Education, Experience, Leadership and Skills. Preview the PDF and download.",
    code: String.raw`%-------------------------------------------------------------------
% Harvard-style bullet resume (one page, letterpaper, 11pt)
%
% Follows the Harvard Office of Career Services resume format:
% centered name, single contact line, then Education, Experience,
% Leadership & Activities and Skills & Interests, each with bold
% organisation / role lines and concise action-verb bullets.
% No colours, no graphics, no icons: it prints cleanly and parses
% well in applicant tracking systems (ATS).
%
% Edit the content between \begin{document} and \end{document}.
% Keep it to one page: trim bullets before shrinking the font.
%-------------------------------------------------------------------

\documentclass[letterpaper,11pt]{article}

\usepackage[margin=0.75in,top=0.6in,bottom=0.6in]{geometry}
\usepackage[T1]{fontenc}
\usepackage[utf8]{inputenc}
\usepackage{enumitem}
\usepackage{titlesec}
\usepackage[hidelinks]{hyperref}
\usepackage{tabularx}

% No page numbers, no paragraph indentation
\pagestyle{empty}
\setlength{\parindent}{0pt}
\setlength{\parskip}{0pt}
\raggedright

% Section headers: small caps with a thin rule underneath
\titleformat{\section}{\large\scshape\bfseries}{}{0pt}{}[\vspace{-3pt}\titlerule]
\titlespacing*{\section}{0pt}{8pt}{4pt}

% Compact bullet lists
\setlist[itemize]{leftmargin=0.18in,itemsep=1pt,parsep=0pt,topsep=2pt,partopsep=0pt,label=\textbullet}

% --- Helper commands ---------------------------------------------------
% Organisation line: \entry{Organisation}{Location}
\newcommand{\entry}[2]{%
  \vspace{4pt}%
  \noindent\textbf{#1}\hfill #2\par}
% Role line: \role{Title}{Dates}
\newcommand{\role}[2]{%
  \noindent\textit{#1}\hfill #2\par}
% Name block: \name{Full Name}
\newcommand{\name}[1]{%
  \begin{center}{\LARGE\bfseries\scshape #1}\end{center}\vspace{-14pt}}
% Contact line
\newcommand{\contact}[1]{\begin{center}#1\end{center}\vspace{-8pt}}

\begin{document}

%-----------------------------------------------------------------------
\name{Jordan A. Smith}
\contact{%
  Cambridge, MA 02138 \textbar{}
  jordansmith@college.harvard.edu \textbar{}
  (617) 555-0142 \textbar{}
  \href{https://linkedin.com/in/jordansmith}{linkedin.com/in/jordansmith}}

%-----------------------------------------------------------------------
\section{Education}

\entry{Harvard University}{Cambridge, MA}
\role{A.B. in Economics, Secondary in Computer Science. GPA 3.8/4.0}{Expected May 2027}
\begin{itemize}
  \item Relevant coursework: Econometrics, Game Theory, Data Structures and Algorithms, Financial Markets
  \item Honors: John Harvard Scholar (top 5\% of class), Dean's List (2024--2026)
\end{itemize}

\entry{Lincoln High School}{Portland, OR}
\role{High School Diploma. Valedictorian, National Merit Scholar}{June 2023}

%-----------------------------------------------------------------------
\section{Experience}

\entry{Goldman Sachs}{New York, NY}
\role{Summer Analyst, Investment Banking Division}{June 2026 -- August 2026}
\begin{itemize}
  \item Built discounted cash flow and comparable-company models for three live M\&A transactions totaling \$2.4B in deal value
  \item Drafted 40+ pages of pitch materials presented to C-suite executives of a Fortune 500 industrials client
  \item Automated weekly market-update workflow in Excel and Python, reducing preparation time by 60\%
\end{itemize}

\entry{Harvard Kennedy School, Center for International Development}{Cambridge, MA}
\role{Research Assistant}{September 2025 -- May 2026}
\begin{itemize}
  \item Cleaned and analyzed a 1.2M-row household survey panel in Stata and R to estimate the effect of cash transfers on school enrollment
  \item Co-authored working paper with faculty; findings presented at the 2026 NEUDC conference
\end{itemize}

\entry{Brightline Analytics}{Portland, OR}
\role{Data Analytics Intern}{June 2025 -- August 2025}
\begin{itemize}
  \item Designed SQL dashboards tracking customer churn for 12 retail clients, surfacing \$300K in at-risk annual revenue
  \item Presented findings to the executive team, leading to the launch of a targeted retention campaign
\end{itemize}

%-----------------------------------------------------------------------
\section{Leadership \& Activities}

\entry{Harvard Undergraduate Consulting Group}{Cambridge, MA}
\role{Case Team Leader}{January 2025 -- Present}
\begin{itemize}
  \item Lead a team of six analysts on a semester-long pro bono market-entry study for a Boston-area nonprofit
  \item Ran recruiting and training for 30 new members; wrote the club's first case-interview preparation guide
\end{itemize}

\entry{Harvard Varsity Lightweight Crew}{Cambridge, MA}
\role{Varsity Rower}{September 2023 -- Present}
\begin{itemize}
  \item Train 20+ hours per week while maintaining a full course load; 2025 Eastern Sprints silver medalist
\end{itemize}

\entry{Phillips Brooks House Association}{Cambridge, MA}
\role{Volunteer Tutor}{September 2023 -- May 2025}
\begin{itemize}
  \item Tutored middle-school students in mathematics twice weekly through the Mission Hill after-school program
\end{itemize}

%-----------------------------------------------------------------------
\section{Skills \& Interests}

\begin{itemize}
  \item \textbf{Technical:} Python (pandas, NumPy), R, Stata, SQL, Excel (advanced modeling), \LaTeX
  \item \textbf{Languages:} Fluent in Spanish; conversational Mandarin
  \item \textbf{Interests:} Distance running, behavioral economics podcasts, sourdough baking, chess
\end{itemize}

\end{document}`,
  },
  {
    id: 74,
    title: "EMNLP 2026",
    description: "EMNLP 2026 NLP conference paper skeleton in ACL two-column style with mandatory Limitations section",
    slug: "emnlp-2026",
    previewUrl: "/templates/emnlp-2026.pdf",
    category: "Academic",
    seoTitle: "EMNLP 2026 LaTeX Template | Free Download & Preview",
    seoDescription:
      "Free EMNLP 2026 LaTeX template: ACL-style two-column paper skeleton with abstract, Limitations and Ethics sections and natbib stub. Preview and download.",
    code: String.raw`%-------------------------------------------------------------------
% EMNLP 2026 paper skeleton (ACL-style, two-column, letterpaper, 11pt)
%
% IMPORTANT -- OFFICIAL STYLE FILES FOR SUBMISSION
% ----------------------------------------------------------------
% EMNLP uses the unified ACL Rolling Review (ARR) style. The official
% template depends on acl.sty and acl_natbib.bst, which are NOT bundled
% here (they are distributed separately under their own license).
%
% Before you submit, download the official style files from
%   https://github.com/acl-org/acl-style-files
% place acl.sty and acl_natbib.bst next to this file, and replace the
% preamble below with:
%   \documentclass[11pt]{article}
%   \usepackage[review]{acl}      % use [final] for the camera-ready
%   \usepackage{times}
%   \usepackage{latexsym}
%   \usepackage[T1]{fontenc}
%   \usepackage[utf8]{inputenc}
%   \usepackage{microtype}
%   \usepackage{inconsolata}
% and use \bibliographystyle{acl_natbib}.
%
% This skeleton emulates the ACL look (Times, two columns, 0.75in
% margins, 11pt) with standard LaTeX packages so it compiles anywhere
% and you can start writing immediately. Section structure follows the
% EMNLP 2026 call for papers: a Limitations section is mandatory and
% does not count toward the page limit; an Ethics Statement is optional.
%-------------------------------------------------------------------

\documentclass[11pt,twocolumn,letterpaper]{article}

\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
\usepackage[margin=0.75in,top=1in,bottom=1in,columnsep=0.25in]{geometry}
\usepackage{amsmath}
\usepackage{newtxtext,newtxmath}   % Times-like text and math (loads after amsmath;
                                   % newtxmath already provides the amssymb/latexsym symbols)
\usepackage{microtype}
\usepackage{graphicx}
\usepackage{booktabs}
\usepackage{url}
\usepackage[hidelinks]{hyperref}
\usepackage[round]{natbib}
\usepackage{inconsolata}

% ACL-style heading sizes
\usepackage{titlesec}
\titleformat{\section}{\large\bfseries}{\thesection}{0.6em}{}
\titleformat{\subsection}{\normalsize\bfseries}{\thesubsection}{0.6em}{}
\titlespacing*{\section}{0pt}{10pt plus 2pt}{4pt}
\titlespacing*{\subsection}{0pt}{8pt plus 2pt}{3pt}

\pagestyle{empty}
\raggedbottom
\setlength{\parskip}{0pt}

\title{\bfseries\Large EMNLP 2026 Submission Template: \\ A Skeleton for Empirical NLP Papers}

\author{%
  \textbf{First Author}$^{1}$ \quad \textbf{Second Author}$^{1,2}$ \quad \textbf{Third Author}$^{2}$ \\[2pt]
  $^{1}$Department of Computer Science, University Name \\
  $^{2}$Industry Research Lab \\
  \texttt{\{first,second\}@university.edu}, \texttt{third@lab.com}}
\date{}

\begin{document}
\maketitle
\thispagestyle{empty}

\begin{abstract}
This document is a skeleton for papers submitted to the 2026 Conference on Empirical Methods in Natural Language Processing (EMNLP 2026). The abstract should be a single paragraph that states the problem, summarizes the proposed method, and reports the key quantitative findings. Keep it under 200 words so that it fits comfortably in the first column.
\end{abstract}

\section{Introduction}
\label{sec:intro}

Introduce the task, explain why it matters, and identify the gap in prior work that this paper fills. EMNLP long papers are limited to eight pages of content and short papers to four pages; references, the Limitations section and appendices do not count toward the limit.

Close the introduction with a concise list of contributions:
\begin{itemize}
  \setlength\itemsep{0pt}
  \item A new method for [task] that [key idea].
  \item A benchmark or dataset of [size] [units] covering [languages or domains].
  \item Empirical results showing [improvement] over strong baselines, with analysis of [phenomenon].
\end{itemize}

\section{Related Work}
\label{sec:related}

Situate the paper relative to prior work on [topic A] \citep{devlin2019bert}, [topic B] \citep{vaswani2017attention}, and [topic C]. Use \verb|\citet{}| for textual citations, e.g.\ \citet{brown2020language} show that \ldots, and \verb|\citep{}| for parenthetical ones.

\section{Method}
\label{sec:method}

Describe the model or approach. Given an input sequence $x = (x_1, \ldots, x_n)$, we model the output $y$ as
\begin{equation}
  P(y \mid x) = \prod_{t=1}^{|y|} P\bigl(y_t \mid y_{<t}, x; \theta\bigr),
  \label{eq:autoregressive}
\end{equation}
where $\theta$ are the model parameters. Training minimizes the negative log-likelihood
\begin{equation}
  \mathcal{L}(\theta) = -\sum_{(x,y) \in \mathcal{D}} \log P(y \mid x; \theta).
\end{equation}

\subsection{Architecture}
Give the architectural details needed to reproduce the work: layer counts, hidden sizes, tokenization, and any task-specific components.

\subsection{Training Objective}
Explain any auxiliary losses, curriculum, or data-selection strategy.

\section{Experiments}
\label{sec:experiments}

\paragraph{Datasets.} List the datasets with sizes and splits, and cite their sources.

\paragraph{Baselines.} Describe the systems you compare against and how they were tuned.

\paragraph{Implementation details.} Report hyperparameters, hardware, training time, and the number of runs used for each reported number.

\section{Results}
\label{sec:results}

Table~\ref{tab:main} reports the main results. Report means and standard deviations over multiple seeds where possible, and mark statistically significant improvements.

\begin{table}[t]
  \centering
  \small
  \begin{tabular}{lccc}
    \toprule
    \textbf{Model} & \textbf{Acc.} & \textbf{F1} & \textbf{BLEU} \\
    \midrule
    Baseline A \citep{devlin2019bert} & 84.2 & 83.1 & 27.4 \\
    Baseline B \citep{brown2020language} & 86.0 & 85.3 & 29.1 \\
    \midrule
    Ours (base)  & 87.4 & 86.6 & 30.2 \\
    Ours (large) & \textbf{89.1} & \textbf{88.4} & \textbf{31.8} \\
    \bottomrule
  \end{tabular}
  \caption{Main results on the test set. Best results in bold.}
  \label{tab:main}
\end{table}

\begin{figure}[t]
  \centering
  \fbox{\parbox[c][1.6in][c]{0.9\columnwidth}{\centering Figure placeholder \\ (replace with \texttt{\textbackslash includegraphics})}}
  \caption{Example figure. Use vector graphics (PDF) where possible and make sure text is legible when printed.}
  \label{fig:example}
\end{figure}

\subsection{Analysis}
Include ablations, error analysis, and qualitative examples that explain \emph{why} the method works.

\section{Conclusion}
\label{sec:conclusion}

Summarize the findings, restate the main contribution, and outline directions for future work.

\section*{Limitations}
EMNLP requires every paper to include a Limitations section. Discuss the scope of the claims, the languages and domains evaluated, computational requirements, and any assumptions that may not hold in practice. This section does not count toward the page limit.

\section*{Ethics Statement}
Optionally discuss potential risks, intended use, data licensing, annotator compensation, and any steps taken to mitigate harm. This section does not count toward the page limit.

\section*{Acknowledgments}
Acknowledgments appear only in the camera-ready version. Remove or anonymize them for the review submission.

% --- References ---------------------------------------------------
% For submission use the official bibliography style:
%   \bibliographystyle{acl_natbib}
%   \bibliography{custom}
% The thebibliography block below is a stub so the skeleton compiles
% without an external .bib file.
\bibliographystyle{plainnat}
\begin{thebibliography}{3}
  \providecommand{\natexlab}[1]{#1}

  \bibitem[Brown et~al.(2020)]{brown2020language}
  Tom Brown, Benjamin Mann, Nick Ryder, et~al. 2020.
  \newblock Language models are few-shot learners.
  \newblock In \emph{Advances in Neural Information Processing Systems}.

  \bibitem[Devlin et~al.(2019)]{devlin2019bert}
  Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019.
  \newblock {BERT}: Pre-training of deep bidirectional transformers for language understanding.
  \newblock In \emph{Proceedings of NAACL-HLT}, pages 4171--4186.

  \bibitem[Vaswani et~al.(2017)]{vaswani2017attention}
  Ashish Vaswani, Noam Shazeer, Niki Parmar, et~al. 2017.
  \newblock Attention is all you need.
  \newblock In \emph{Advances in Neural Information Processing Systems}.
\end{thebibliography}

\appendix
\section{Additional Results}
\label{app:extra}
Appendices follow the references and may contain extra experiments, prompts, and dataset details.

\end{document}`,
  },
  {
    id: 75,
    title: "Beamer Dark Theme",
    description: "Dark-mode Beamer presentation with high-contrast slides, cyan accents and frame numbers",
    slug: "beamer-dark",
    previewUrl: "/templates/beamer-dark.pdf",
    category: "Presentations",
    seoTitle: "Beamer Dark Theme Template (LaTeX) | Free Download & Preview",
    seoDescription:
      "Free Beamer dark theme template for LaTeX: dark background, light text, cyan accents, frame numbers, no nav bar. Compiles with pdflatex. Preview and download.",
    code: String.raw`%-------------------------------------------------------------------
% Beamer dark theme presentation
%
% A complete, pdflatex-safe dark-mode Beamer deck. It builds on the
% Madrid theme and overrides the colour palette so slides have a dark
% background, light text and a cyan accent. No extra fonts or theme
% packages are required.
%
% Tips:
%   * Change the accent colour by editing \definecolor{accent}.
%   * For a pure black background use  bg=black  in background canvas.
%   * \pause reveals bullets one at a time; remove it for handouts
%     (or compile with \documentclass[handout]{beamer}).
%-------------------------------------------------------------------

\documentclass[11pt,aspectratio=169]{beamer}

\usetheme{Madrid}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
\usepackage{lmodern}
\usepackage{amsmath,amssymb}
\usepackage{booktabs}
\usepackage{graphicx}
\usepackage{xcolor}

% --- Dark palette ----------------------------------------------------
\definecolor{bgdark}{HTML}{1E1E24}     % slide background
\definecolor{bgpanel}{HTML}{2B2B33}    % frametitle / block backgrounds
\definecolor{fglight}{HTML}{E6E6E6}    % body text
\definecolor{fgmuted}{HTML}{A0A0A8}    % footline, captions
\definecolor{accent}{HTML}{4FC3F7}     % cyan accent
\definecolor{accent2}{HTML}{FFB74D}    % orange secondary accent

\setbeamercolor{background canvas}{bg=bgdark}
\setbeamercolor{normal text}{fg=fglight,bg=bgdark}
\setbeamercolor{structure}{fg=accent}
\setbeamercolor{alerted text}{fg=accent2}
\setbeamercolor{example text}{fg=accent}

\setbeamercolor{frametitle}{fg=fglight,bg=bgpanel}
\setbeamercolor{framesubtitle}{fg=fgmuted}
\setbeamercolor{title}{fg=fglight}
\setbeamercolor{subtitle}{fg=fgmuted}
\setbeamercolor{author}{fg=fglight}
\setbeamercolor{institute}{fg=fgmuted}
\setbeamercolor{date}{fg=fgmuted}

\setbeamercolor{palette primary}{fg=fglight,bg=bgpanel}
\setbeamercolor{palette secondary}{fg=fglight,bg=bgpanel!80!accent}
\setbeamercolor{palette tertiary}{fg=bgdark,bg=accent}
\setbeamercolor{palette quaternary}{fg=fglight,bg=bgpanel}
\setbeamercolor{title in head/foot}{fg=fgmuted,bg=bgpanel}
\setbeamercolor{author in head/foot}{fg=fgmuted,bg=bgpanel}
\setbeamercolor{date in head/foot}{fg=fgmuted,bg=bgpanel}

\setbeamercolor{block title}{fg=bgdark,bg=accent}
\setbeamercolor{block body}{fg=fglight,bg=bgpanel}
\setbeamercolor{block title alerted}{fg=bgdark,bg=accent2}
\setbeamercolor{block body alerted}{fg=fglight,bg=bgpanel}
\setbeamercolor{block title example}{fg=bgdark,bg=accent}
\setbeamercolor{block body example}{fg=fglight,bg=bgpanel}

\setbeamercolor{itemize item}{fg=accent}
\setbeamercolor{itemize subitem}{fg=accent2}
\setbeamercolor{enumerate item}{fg=accent}
\setbeamercolor{caption name}{fg=accent}
\setbeamercolor{section in toc}{fg=fglight}
\setbeamercolor{subsection in toc}{fg=fgmuted}

% --- Templates -------------------------------------------------------
\setbeamertemplate{navigation symbols}{}
\setbeamertemplate{itemize items}[circle]
\setbeamertemplate{blocks}[rounded][shadow=false]
\setbeamertemplate{caption}[numbered]
\setbeamerfont{frametitle}{series=\bfseries}
\setbeamerfont{title}{series=\bfseries,size=\LARGE}

% Footline: author | title | frame number / total
\setbeamertemplate{footline}{%
  \leavevmode%
  \hbox{%
    \begin{beamercolorbox}[wd=.3\paperwidth,ht=2.4ex,dp=1ex,left,leftskip=1em]{author in head/foot}%
      \usebeamerfont{author in head/foot}\insertshortauthor
    \end{beamercolorbox}%
    \begin{beamercolorbox}[wd=.5\paperwidth,ht=2.4ex,dp=1ex,center]{title in head/foot}%
      \usebeamerfont{title in head/foot}\insertshorttitle
    \end{beamercolorbox}%
    \begin{beamercolorbox}[wd=.2\paperwidth,ht=2.4ex,dp=1ex,right,rightskip=1em]{date in head/foot}%
      \usebeamerfont{date in head/foot}\insertframenumber{} / \inserttotalframenumber
    \end{beamercolorbox}}%
  \vskip0pt%
}

% --- Metadata --------------------------------------------------------
\title[Dark Theme Slides]{A Dark Theme for Beamer}
\subtitle{Clean, high-contrast slides for talks and lectures}
\author[J. Doe]{Jane Doe}
\institute{Department of Computer Science \\ Example University}
\date{\today}

\begin{document}

% 1. Title ------------------------------------------------------------
\begin{frame}[plain]
  \titlepage
\end{frame}

% 2. Outline ----------------------------------------------------------
\begin{frame}{Outline}
  \tableofcontents
\end{frame}

% 3. Bullets with pause ----------------------------------------------
\section{Motivation}
\begin{frame}{Why a dark theme?}
  \begin{itemize}
    \item Dark backgrounds reduce glare in dim lecture halls \pause
    \item High-contrast accents draw attention to the key point \pause
    \item Code listings and plots with dark backgrounds blend in naturally \pause
    \item It looks good on screen recordings and video calls
  \end{itemize}
  \vspace{1em}
  \begin{block}{Key idea}
    Keep the palette to one background, one text colour and one or two accents.
  \end{block}
\end{frame}

% 4. Figure placeholder ----------------------------------------------
\section{Method}
\begin{frame}{A figure}
  \begin{figure}
    \centering
    % Replace the box with: \includegraphics[width=0.6\linewidth]{figure.pdf}
    \begin{beamercolorbox}[wd=0.6\linewidth,ht=0.42\textheight,center,rounded=true]{block body}
      \usebeamercolor[fg]{normal text}\Large Figure placeholder
    \end{beamercolorbox}
    \caption{Use light lines and labels so plots stay readable on the dark canvas.}
  \end{figure}
\end{frame}

% 5. Table ------------------------------------------------------------
\section{Results}
\begin{frame}{A table}
  \begin{table}
    \centering
    \begin{tabular}{lccc}
      \toprule
      \textbf{Model} & \textbf{Accuracy} & \textbf{F1} & \textbf{Latency (ms)} \\
      \midrule
      Baseline        & 84.2 & 83.1 & 12 \\
      Ours (small)    & 87.4 & 86.6 & 14 \\
      Ours (large)    & \alert{89.1} & \alert{88.4} & 21 \\
      \bottomrule
    \end{tabular}
    \caption{Results on the held-out test set. Best values highlighted.}
  \end{table}
\end{frame}

% 6. Equation ---------------------------------------------------------
\begin{frame}{An equation}
  The model is trained by minimising the negative log-likelihood
  \begin{equation*}
    \mathcal{L}(\theta) = -\sum_{(x,y)\in\mathcal{D}} \log P(y \mid x;\theta)
    + \lambda \lVert \theta \rVert_2^2 .
  \end{equation*}
  \begin{exampleblock}{Interpretation}
    The first term fits the data; the second term, weighted by $\lambda$, regularises the parameters $\theta$.
  \end{exampleblock}
\end{frame}

% 7. Two columns ------------------------------------------------------
\section{Discussion}
\begin{frame}{Two columns}
  \begin{columns}[T]
    \begin{column}{0.48\textwidth}
      \textbf{Advantages}
      \begin{itemize}
        \item Less eye strain in dark rooms
        \item Accent colours stand out
        \item Works with \texttt{pdflatex}
      \end{itemize}
    \end{column}
    \begin{column}{0.48\textwidth}
      \textbf{Things to watch}
      \begin{itemize}
        \item Printed handouts use a lot of ink
        \item Check contrast on projectors
        \item Use light-coloured plot axes
      \end{itemize}
    \end{column}
  \end{columns}
\end{frame}

% 8. Closing ----------------------------------------------------------
\begin{frame}[plain]
  \centering
  \vfill
  {\usebeamercolor[fg]{title}\usebeamerfont{title}Thank you!}\\[1em]
  {\usebeamercolor[fg]{subtitle}Questions?}\\[2em]
  {\usebeamercolor[fg]{structure}\texttt{jane.doe@example.edu}}
  \vfill
\end{frame}

\end{document}`,
  },
  {
    id: 76,
    title: "Research Poster",
    description: "A0 landscape academic poster with beamerposter: three columns, title bar, TikZ figure and reference block",
    slug: "conference-poster",
    previewUrl: "/templates/conference-poster.pdf",
    category: "Presentations",
    seoTitle: "Research Poster Template (LaTeX, A0 beamerposter) | Free",
    seoDescription:
      "Free research poster template in LaTeX: A0 landscape beamerposter with three columns, title bar, TikZ figure and references. Compiles with plain pdflatex.",
    code: String.raw`%-------------------------------------------------------------------
% Academic conference poster (A0 landscape, beamerposter, 3 columns)
%
% A complete scientific poster built on beamer + beamerposter. It
% compiles with plain pdflatex, needs no external images (the logos
% and figures are drawn with TikZ placeholders) and prints at A0
% landscape (1189 x 841 mm). Everything is driven by a small colour
% palette and the standard beamer block environments, so you can
% restyle the whole poster by editing a few lines in the preamble.
%
% Quick guide
%   * Paper size / orientation: edit the beamerposter options below.
%     size=a0 | a1 | a2 | a3 | custom, orientation=landscape | portrait.
%     scale=1.3 enlarges every font; lower it if text does not fit.
%   * For a 36 x 48 in US poster use
%       \usepackage[size=custom,width=121.92,height=91.44,scale=1.3]{beamerposter}
%     (dimensions in centimetres, width x height).
%   * Replace \logoplaceholder{...} with
%       \includegraphics[width=10cm]{university-logo.png}
%     once you have the logo file next to this .tex file.
%   * Column widths are set as fractions of \paperwidth in the body.
%   * Blocks: block (primary colour), alertblock (accent colour),
%     exampleblock (muted). Keep 4-7 blocks; posters are read in 90 s.
%-------------------------------------------------------------------

\documentclass[final,t]{beamer}
\usepackage[size=a0,orientation=landscape,scale=1.3]{beamerposter}

\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
\usepackage{lmodern}
\usepackage{amsmath,amssymb}
\usepackage{booktabs}
\usepackage{tikz}
\usetikzlibrary{arrows.meta,positioning,shapes.geometric}

% --- Colour palette ----------------------------------------------------
\definecolor{primary}{HTML}{1F3A5F}   % headline, block titles
\definecolor{accent}{HTML}{E07A1F}    % highlights, alert blocks
\definecolor{panel}{HTML}{F3F5F9}     % block body background
\definecolor{ink}{HTML}{222222}       % body text

\usetheme{default}
\setbeamertemplate{navigation symbols}{}
\setbeamertemplate{caption}[numbered]
\setbeamertemplate{itemize items}[triangle]
\setbeamertemplate{blocks}[rounded][shadow=false]

\setbeamercolor{background canvas}{bg=white}
\setbeamercolor{normal text}{fg=ink}
\setbeamercolor{structure}{fg=primary}
\setbeamercolor{headline}{fg=white,bg=primary}
\setbeamercolor{accentbar}{bg=accent}
\setbeamercolor{footline}{fg=white,bg=primary}
\setbeamercolor{block title}{fg=white,bg=primary}
\setbeamercolor{block body}{fg=ink,bg=panel}
\setbeamercolor{block title alerted}{fg=white,bg=accent}
\setbeamercolor{block body alerted}{fg=ink,bg=accent!8!white}
\setbeamercolor{block title example}{fg=white,bg=primary!70!black}
\setbeamercolor{block body example}{fg=ink,bg=panel}
\setbeamercolor{item}{fg=accent}
\setbeamercolor{caption name}{fg=primary}

\setbeamerfont{title}{size=\VeryHuge,series=\bfseries}
\setbeamerfont{author}{size=\LARGE}
\setbeamerfont{institute}{size=\Large}
\setbeamerfont{block title}{size=\Large,series=\bfseries}
\setbeamerfont{caption}{size=\normalsize}

\setbeamersize{text margin left=2cm,text margin right=2cm}

% Vertical gap after each block
\addtobeamertemplate{block end}{}{\vspace*{1.2cm}}
\addtobeamertemplate{block alerted end}{}{\vspace*{1.2cm}}
\addtobeamertemplate{block example end}{}{\vspace*{1.2cm}}

% --- Logo placeholder (swap for \includegraphics) ---------------------
\newcommand{\logoplaceholder}[1]{%
  \begin{tikzpicture}
    \draw[white,line width=3pt,rounded corners=14pt,fill=primary!80!white]
      (0,0) rectangle (11,11);
    \node[white,font=\Large,align=center] at (5.5,5.5) {#1};
  \end{tikzpicture}}

% --- Title bar -------------------------------------------------------
\setbeamertemplate{headline}{%
  \begin{beamercolorbox}[wd=\paperwidth]{headline}
    \vskip2cm
    \hspace{2cm}%
    \begin{minipage}[c]{0.12\paperwidth}
      \centering\logoplaceholder{University\\logo}
    \end{minipage}%
    \begin{minipage}[c]{0.70\paperwidth}
      \centering
      {\usebeamerfont{title}\inserttitle\par}
      \vskip1.2cm
      {\usebeamerfont{author}\insertauthor\par}
      \vskip0.6cm
      {\usebeamerfont{institute}\insertinstitute\par}
    \end{minipage}%
    \begin{minipage}[c]{0.12\paperwidth}
      \centering\logoplaceholder{Lab or\\funder logo}
    \end{minipage}
    \vskip2cm
  \end{beamercolorbox}
  \begin{beamercolorbox}[wd=\paperwidth,ht=0.8cm]{accentbar}\end{beamercolorbox}
}

% --- Footer ----------------------------------------------------------
\setbeamertemplate{footline}{%
  \begin{beamercolorbox}[wd=\paperwidth,ht=3.2cm,dp=1.2cm,leftskip=2cm,rightskip=2cm]{footline}
    \vskip1.3cm
    \large
    \textbf{Contact:} first.author@example.edu
    \hfill
    \textbf{Code and data:} github.com/example-lab/adaptive-sampling
    \hfill
    \textbf{Presented at} Example Conference on Machine Learning, 2027
  \end{beamercolorbox}}

% --- Poster metadata -------------------------------------------------
\title{Adaptive Sampling for Efficient Training of Large Vision Models}
\author{First Author\inst{1} \and Second Author\inst{2} \and Third Author\inst{1}}
\institute{\inst{1}Department of Computer Science, Example University
  \qquad \inst{2}Institute for Applied Mathematics, Another University}

\begin{document}
\begin{frame}[t]
\vspace{1cm}
\begin{columns}[t]

% =====================================================================
\begin{column}{0.30\paperwidth}

\begin{block}{Introduction}
  Training large vision models is dominated by the cost of passing
  \emph{every} image through the network at \emph{every} epoch, even
  though most examples stop contributing useful gradient early.
  \begin{itemize}
    \item \textbf{Problem:} uniform sampling wastes 40--60\,\% of compute
      on examples the model already fits.
    \item \textbf{Idea:} score examples online with a cheap proxy and
      sample proportionally to their estimated learning value.
    \item \textbf{Result:} same accuracy in 0.55$\times$ the wall-clock
      time on three benchmarks, with no change to the architecture.
  \end{itemize}
\end{block}

\begin{block}{Method}
  Each example $i$ receives a score $s_i$ from an exponential moving
  average of its recent loss, and the sampling distribution is
  \begin{equation}
    p_i = (1-\varepsilon)\,\frac{s_i^{\alpha}}{\sum_j s_j^{\alpha}}
          + \frac{\varepsilon}{N},
  \end{equation}
  where $\alpha$ controls sharpness and $\varepsilon$ guarantees that
  every example is still visited. Gradients are importance-weighted by
  $1/(N p_i)$ so the estimator stays unbiased.

  \vspace{0.5cm}
  \begin{center}
  \begin{tikzpicture}[
      node distance=1.6cm,
      box/.style={draw=primary,line width=2.5pt,rounded corners=10pt,
                  fill=white,minimum width=7.5cm,minimum height=3cm,
                  align=center,font=\large},
      arr/.style={-{Latex[length=7mm]},line width=2.5pt,primary}]
    \node[box] (data) {Dataset\\$N$ examples};
    \node[box,right=of data] (score) {Score\\$s_i \leftarrow$ EMA(loss)};
    \node[box,right=of score] (sample) {Sample\\$p_i \propto s_i^{\alpha}$};
    \node[box,right=of sample,fill=accent!15!white,draw=accent] (train) {Train\\weighted SGD};
    \draw[arr] (data) -- (score);
    \draw[arr] (score) -- (sample);
    \draw[arr] (sample) -- (train);
    \draw[arr] (train.south) -- ++(0,-1.4) -| (score.south);
  \end{tikzpicture}
  \end{center}
  \vspace{0.3cm}
  \small The scorer runs on the forward pass that training performs
  anyway, so the overhead is below 2\,\% of an epoch.
\end{block}

\end{column}

% =====================================================================
\begin{column}{0.30\paperwidth}

\begin{block}{Results}
  \begin{center}
  % Placeholder bar chart drawn with TikZ. Replace with
  % \includegraphics[width=0.9\linewidth]{results.pdf} for real data.
  \begin{tikzpicture}[x=1cm,y=1cm]
    % axes
    \draw[line width=2pt] (0,0) -- (30,0);
    \draw[line width=2pt] (0,0) -- (0,16);
    \foreach \y/\lab in {0/0,4/25,8/50,12/75,16/100}
      \draw[line width=1.5pt] (-0.4,\y) -- (0,\y) node[left,xshift=-4mm,font=\normalsize] {\lab};
    \node[rotate=90,font=\large] at (-3.2,8) {Relative training time (\%)};
    % bars: uniform, random drop, loss-ranked, ours
    \foreach \x/\h/\lab/\col in {
        3/16/Uniform/primary!40!white,
        10/13.4/Random drop/primary!40!white,
        17/11.2/Loss-ranked/primary!40!white,
        24/8.8/Ours/accent}{
      \fill[\col] (\x,0) rectangle ++(5,\h);
      \draw[line width=1.5pt,primary] (\x,0) rectangle ++(5,\h);
      \node[above,font=\large\bfseries] at (\x+2.5,\h) {\pgfmathparse{int(round(\h*100/16))}\pgfmathresult\,\%};
      \node[below,font=\large,yshift=-3mm] at (\x+2.5,0) {\lab};
    }
  \end{tikzpicture}
  \end{center}
  \vspace{0.2cm}
  {\centering\small Figure 1: Wall-clock time to reach the baseline
  accuracy on ImageNet-1k (ResNet-50). Lower is better.\par}

  \vspace{1cm}
  \begin{center}
  \begin{tabular}{lccc}
    \toprule
    Method & CIFAR-100 & ImageNet-1k & Places365 \\
    \midrule
    Uniform sampling   & 80.1 & 76.3 & 54.7 \\
    Random drop (50\%) & 77.9 & 73.8 & 52.1 \\
    Loss-ranked        & 80.0 & 76.0 & 54.4 \\
    \textbf{Ours}      & \textbf{80.4} & \textbf{76.5} & \textbf{54.9} \\
    \bottomrule
  \end{tabular}
  \end{center}
  \vspace{0.2cm}
  {\centering\small Table 1: Top-1 accuracy (\%) at a fixed compute
  budget of 0.55$\times$ the uniform baseline.\par}
\end{block}

\begin{exampleblock}{Ablation}
  \begin{itemize}
    \item Sharpness $\alpha \in [0.5, 1.0]$ is robust; $\alpha > 2$ overfits
      hard examples.
    \item Removing the $\varepsilon$ floor costs 0.8 points of accuracy.
    \item EMA half-life of 3 epochs works across all three datasets.
  \end{itemize}
\end{exampleblock}

\end{column}

% =====================================================================
\begin{column}{0.30\paperwidth}

\begin{alertblock}{Key findings}
  \begin{itemize}
    \item \textbf{1.8$\times$ faster} training to target accuracy.
    \item \textbf{No accuracy loss} on three datasets and two architectures.
    \item \textbf{Drop-in:} a data loader change only, no new hyperparameters
      beyond $\alpha$ and $\varepsilon$.
  \end{itemize}
\end{alertblock}

\begin{block}{Conclusion}
  Adaptive sampling turns the loss signal the model already produces
  into a free curriculum. Because the estimator is unbiased, standard
  convergence guarantees still apply, and the practical speed-up grows
  with dataset redundancy.

  \vspace{0.5cm}
  \textbf{Future work:} extend the scorer to multimodal pre-training,
  study interactions with data augmentation, and release a
  framework-agnostic loader.
\end{block}

\begin{block}{References}
  \small
  \begin{enumerate}
    \item A. Katharopoulos and F. Fleuret. Not all samples are created
      equal: Deep learning with importance sampling. \emph{ICML}, 2018.
    \item Y. Bengio, J. Louradour, R. Collobert, and J. Weston.
      Curriculum learning. \emph{ICML}, 2009.
    \item T. Schaul, J. Quan, I. Antonoglou, and D. Silver. Prioritized
      experience replay. \emph{ICLR}, 2016.
    \item K. He, X. Zhang, S. Ren, and J. Sun. Deep residual learning for
      image recognition. \emph{CVPR}, 2016.
  \end{enumerate}
\end{block}

\begin{block}{Acknowledgements}
  \small This work was supported by Example Research Council grant
  EX/0000001. Compute was provided by the Example University HPC centre.
\end{block}

\end{column}
\end{columns}
\end{frame}
\end{document}`,
  },
  {
    id: 77,
    title: "IEEE Conference Paper",
    description: "Official IEEEtran conference format with author blocks, abstract, index terms, equation, table, figure and references",
    slug: "ieee-conference",
    previewUrl: "/templates/ieee-conference.pdf",
    category: "Academic",
    seoTitle: "IEEE Conference Paper Template (IEEEtran) | Free LaTeX",
    seoDescription:
      "Free IEEE conference paper template in LaTeX using the official IEEEtran class: author blocks, index terms, table, figure and references.",
    code: String.raw`%-------------------------------------------------------------------
% IEEE conference paper (IEEEtran, conference mode)
%
% This is the full official IEEE conference format: the IEEEtran class
% in [conference] mode is what IEEE conferences ask authors to use, and
% it is part of every TeX Live / MiKTeX installation. The class sets
% every rule of the IEEE paper format for you:
%
%   * US letter paper (8.5 x 11 in), two 3.5 in columns with a
%     12 pt (1/6 in) gutter; margins fixed by the class (about 0.7 in
%     at the sides and top, 1 in at the bottom)
%   * 10 pt Times-like body text, 24 pt title, 11 pt author block
%   * Abstract and Index Terms in bold, no page numbers
%   * Roman-numbered sections, small-caps section headings
%   * Figures and tables captioned top (tables) and bottom (figures)
%
% Do NOT add \usepackage{geometry} or change \textwidth; the class is
% already correct and the IEEE PDF eXpress checker will reject papers
% with altered margins.
%
% Author block: use \IEEEauthorblockN for names and \IEEEauthorblockA
% for affiliations; separate authors with \and. For more than three
% authors use the "\IEEEauthorrefmark" style shown in the comment below.
%
% References: the IEEEtran bibliography style (IEEEtran.bst) is bundled
% with the class. This template uses a hand-written thebibliography so
% it compiles standalone. With BibTeX, delete that environment and use
%   \bibliographystyle{IEEEtran}
%   \bibliography{refs}
%-------------------------------------------------------------------

\documentclass[conference]{IEEEtran}
\IEEEoverridecommandlockouts   % needed for \thanks (funding footnote)

\usepackage{cite}              % collapses [1], [2], [3] into [1]--[3]
\usepackage{amsmath,amssymb,amsfonts}
\usepackage{algorithmic}
\usepackage{graphicx}
\usepackage{booktabs}
\usepackage{textcomp}
\usepackage{xcolor}
\usepackage{tikz}              % used only for the placeholder figure

% IEEE recommends BibTeX-style capitalisation and these abbreviations
\def\BibTeX{{\rm B\kern-.05em{\sc i\kern-.025em b}\kern-.08em
    T\kern-.1667em\lower.7ex\hbox{E}\kern-.125emX}}

\begin{document}

\title{Energy-Aware Scheduling for Edge Inference\\
  with Latency Guarantees\thanks{This work was supported in part by
  the Example Science Foundation under Grant EX-2027-0001.}}

% --- Author block ----------------------------------------------------
% One \IEEEauthorblockN / \IEEEauthorblockA pair per author (or per
% group of authors sharing an affiliation). Keep email addresses; IEEE
% requires at least the corresponding author's.
\author{%
  \IEEEauthorblockN{1\textsuperscript{st} Given Name Surname}
  \IEEEauthorblockA{\textit{Dept. of Electrical Engineering} \\
    \textit{Example University}\\
    City, Country \\
    first.author@example.edu}
  \and
  \IEEEauthorblockN{2\textsuperscript{nd} Given Name Surname}
  \IEEEauthorblockA{\textit{School of Computing} \\
    \textit{Another University}\\
    City, Country \\
    second.author@example.org}
  \and
  \IEEEauthorblockN{3\textsuperscript{rd} Given Name Surname}
  \IEEEauthorblockA{\textit{Research Division} \\
    \textit{Example Labs Inc.}\\
    City, Country \\
    third.author@example.com}
}
% Alternative for many authors with shared affiliations:
% \author{\IEEEauthorblockN{A. Author\IEEEauthorrefmark{1},
%   B. Author\IEEEauthorrefmark{2} and C. Author\IEEEauthorrefmark{1}}
%   \IEEEauthorblockA{\IEEEauthorrefmark{1}Example University, City, Country}
%   \IEEEauthorblockA{\IEEEauthorrefmark{2}Example Labs, City, Country}}

\maketitle

% --- Abstract and index terms ---------------------------------------
\begin{abstract}
Edge devices increasingly run deep neural network inference under
strict latency budgets while being limited by battery capacity. This
paper proposes an energy-aware scheduler that selects a per-request
model variant and processor frequency so that the end-to-end deadline
is met with the lowest expected energy. We formulate the choice as a
constrained Markov decision process, derive a lightweight threshold
policy, and evaluate it on three commodity edge boards. Compared with a
performance governor, the scheduler reduces energy per inference by
31\,\% on average while missing fewer than 0.5\,\% of deadlines.
\end{abstract}

\begin{IEEEkeywords}
edge computing, energy efficiency, DVFS, deep learning inference,
real-time scheduling
\end{IEEEkeywords}

% --- Body ------------------------------------------------------------
\section{Introduction}
\IEEEPARstart{D}{eep} learning inference has moved from data centres to
phones, cameras and sensors, where every joule matters. Dynamic voltage
and frequency scaling (DVFS) and model selection are the two most
effective knobs for trading latency against energy, but they are
usually tuned independently and offline~\cite{han2016,lane2016}.

This paper makes three contributions. First, we model the joint
selection of a model variant and a core frequency as a constrained
Markov decision process (CMDP) whose constraint is the deadline-miss
rate (Section~\ref{sec:method}). Second, we show that the optimal
policy has a threshold structure that can be stored as a small table
and evaluated in microseconds. Third, we implement the scheduler on
three edge boards and report energy, latency and accuracy
(Section~\ref{sec:results}).

\section{Related Work}
Prior work on efficient inference falls into two groups. Model-side
techniques such as pruning, quantisation and early exit reduce the work
per request~\cite{han2016,teerapittayanon2016}. System-side techniques
such as DVFS governors and offloading change how the work is executed
\cite{lane2016,kang2017}. Our scheduler sits between the two: it treats
the available model variants as actions and chooses among them online.

\section{Method}\label{sec:method}
\subsection{System Model}
Requests arrive as a renewal process with mean inter-arrival time
$1/\lambda$. For each request the scheduler picks a model variant
$m \in \mathcal{M}$ and a frequency $f \in \mathcal{F}$. The latency
$L(m,f)$ and energy $E(m,f)$ are measured offline; the accuracy
$A(m)$ depends on the variant only.

\subsection{Problem Formulation}
We minimise the long-run average energy subject to a bound on the
deadline-miss probability and a minimum average accuracy:
\begin{equation}
  \begin{aligned}
    \min_{\pi}\quad & \lim_{T\to\infty}\frac{1}{T}\sum_{t=1}^{T}
      \mathbb{E}_{\pi}\big[E(m_t,f_t)\big] \\
    \text{s.t.}\quad & \Pr\big[L(m_t,f_t) > D\big] \le \delta,
      \qquad \bar{A} \ge A_{\min}.
  \end{aligned}
  \label{eq:cmdp}
\end{equation}
Using a Lagrangian relaxation of~\eqref{eq:cmdp}, the problem reduces to
an unconstrained MDP whose per-step cost is
$E(m,f) + \mu\,\mathbb{I}[L(m,f) > D] - \nu A(m)$, and the resulting
policy is a threshold on the remaining slack time~\cite{altman1999}.

\subsection{Algorithm}
\begin{algorithmic}[1]
  \STATE Offline: profile $L(m,f)$, $E(m,f)$ for all $(m,f)$
  \STATE Solve the relaxed MDP by value iteration; store thresholds
  \FOR{each request with deadline $D$}
    \STATE $s \leftarrow D - \text{queueing delay}$
    \STATE $(m,f) \leftarrow \text{lookup}(s)$ \COMMENT{threshold table}
    \STATE set frequency $f$; run model $m$
  \ENDFOR
\end{algorithmic}

\section{Experimental Results}\label{sec:results}
\subsection{Setup}
We evaluate on three boards (Table~\ref{tab:boards}) running image
classification with four variants of a MobileNet-style network. The
deadline is 50\,ms and the target miss rate $\delta = 0.5\,\%$.

\begin{table}[htbp]
  \caption{Evaluation Platforms}
  \label{tab:boards}
  \centering
  \begin{tabular}{lccc}
    \toprule
    \textbf{Board} & \textbf{CPU cores} & \textbf{Freq. range (GHz)} & \textbf{Idle power (W)} \\
    \midrule
    Board A & 4 & 0.6--1.8 & 1.9 \\
    Board B & 6 & 0.4--2.2 & 2.6 \\
    Board C & 8 & 0.5--2.0 & 3.1 \\
    \bottomrule
  \end{tabular}
\end{table}

\subsection{Energy and Latency}
Fig.~\ref{fig:energy} shows energy per inference. The threshold policy
tracks the offline optimum within 4\,\% and beats the performance
governor by 31\,\% on average, because it slows the processor whenever
the slack time allows and switches to a smaller variant only when
slowing down would miss the deadline.

\begin{figure}[htbp]
  \centering
  % Placeholder figure drawn with TikZ. Replace with
  % \includegraphics[width=\columnwidth]{energy.pdf}
  \begin{tikzpicture}[x=1.0cm,y=1.0cm]
    \draw[->] (0,0) -- (7.4,0) node[below left] {\footnotesize board};
    \draw[->] (0,0) -- (0,4.2) node[left] {\footnotesize mJ};
    \foreach \y in {1,2,3,4} \draw (0.1,\y) -- (-0.1,\y) node[left] {\footnotesize \y0};
    \foreach \x/\g/\o/\lab in {1/3.6/2.4/A, 3.2/3.0/2.1/B, 5.4/3.9/2.7/C}{
      \fill[gray!50] (\x,0) rectangle ++(0.8,\g);
      \fill[black!80] (\x+0.9,0) rectangle ++(0.8,\o);
      \node[below] at (\x+0.85,0) {\footnotesize \lab};
    }
    \fill[gray!50] (4.8,3.9) rectangle ++(0.3,0.25);
    \node[right] at (5.1,4.0) {\footnotesize governor};
    \fill[black!80] (4.8,3.5) rectangle ++(0.3,0.25);
    \node[right] at (5.1,3.6) {\footnotesize ours};
  \end{tikzpicture}
  \caption{Energy per inference for the performance governor and the
    proposed scheduler on the three boards.}
  \label{fig:energy}
\end{figure}

\subsection{Discussion}
The accuracy constraint was active on Board A only, where the scheduler
chose the smallest variant for 12\,\% of requests. Raising $A_{\min}$
by one point increased energy by 6\,\%, which quantifies the
accuracy--energy trade-off the operator controls through
$\nu$ in~\eqref{eq:cmdp}.

\section{Conclusion}
We presented a scheduler that jointly chooses the model variant and
processor frequency for edge inference, proved that the optimal policy
is a threshold rule, and showed energy savings of 31\,\% with
negligible deadline misses. Future work includes multi-tenant devices
and learning the profiles online.

\section*{Acknowledgment}
The authors thank the anonymous reviewers for their comments and the
Example University systems group for access to the test boards.

% --- References ------------------------------------------------------
% Hand-written for a self-contained template. IEEE style: initials
% first, title in quotes, venue in italics, year last.
\begin{thebibliography}{00}
\bibitem{han2016} S. Han, H. Mao, and W. J. Dally, \textquotedblleft Deep compression:
  Compressing deep neural networks with pruning, trained quantization
  and Huffman coding,'' in \emph{Proc. Int. Conf. Learn. Represent.
  (ICLR)}, 2016.
\bibitem{lane2016} N. D. Lane \emph{et al.}, \textquotedblleft DeepX: A software
  accelerator for low-power deep learning inference on mobile devices,''
  in \emph{Proc. 15th ACM/IEEE Int. Conf. Inf. Process. Sensor Netw.
  (IPSN)}, 2016, pp. 1--12.
\bibitem{teerapittayanon2016} S. Teerapittayanon, B. McDanel, and
  H. T. Kung, \textquotedblleft BranchyNet: Fast inference via early exiting from deep
  neural networks,'' in \emph{Proc. 23rd Int. Conf. Pattern Recognit.
  (ICPR)}, 2016, pp. 2464--2469.
\bibitem{kang2017} Y. Kang \emph{et al.}, \textquotedblleft Neurosurgeon: Collaborative
  intelligence between the cloud and mobile edge,'' in \emph{Proc. 22nd
  Int. Conf. Archit. Support Program. Lang. Oper. Syst. (ASPLOS)},
  2017, pp. 615--629.
\bibitem{altman1999} E. Altman, \emph{Constrained Markov Decision
  Processes}. Boca Raton, FL, USA: Chapman \& Hall/CRC, 1999.
\end{thebibliography}

\end{document}`,
  },
  {
    id: 78,
    title: "JFM Paper",
    description: "Journal of Fluid Mechanics style article with running heads, author-year citations, abstract, keywords and back matter",
    slug: "jfm-paper",
    previewUrl: "/templates/jfm-paper.pdf",
    category: "Academic",
    seoTitle: "JFM LaTeX Template (Journal of Fluid Mechanics) | Free",
    seoDescription:
      "Free Journal of Fluid Mechanics (JFM) style LaTeX template: single column, running heads, author-year citations, abstract, keywords and JFM back matter.",
    code: String.raw`%-------------------------------------------------------------------
% Journal of Fluid Mechanics (JFM) style article
%
% IMPORTANT -- OFFICIAL CLASS FOR SUBMISSION
% ----------------------------------------------------------------
% JFM manuscripts are typeset with the jfm.cls class distributed by
% Cambridge University Press. That class is NOT part of TeX Live, so
% this template mirrors the JFM layout with the standard article class
% and common packages, and compiles anywhere. Before you submit,
% download the official JFM LaTeX template (jfm.cls, jfm.bst and the
% instructions for contributors) from the Cambridge University Press
% author pages for the journal
%   https://www.cambridge.org/core/journals/journal-of-fluid-mechanics
% and move the body of this file into it. The front-matter macros used
% below (\shorttitle, \shortauthor, \aff, \corresp, \email,
% \affiliation, keywords environment) are named exactly as in jfm.cls
% so the body transfers with minimal edits; you only delete the
% emulation block in the preamble.
%
% What the emulation reproduces
%   * 10 pt single-column text on a JFM-sized text block
%   * The banner line that jfm.cls prints above the title
%   * Title, author list with affiliation superscripts, corresponding
%     author email, received/revised dates
%   * Abstract, Key words, numbered sections and equations
%   * Running heads: short title (odd pages) and short author (even)
%   * Author-year citations in JFM form: Batchelor (1967), (Pope 2000)
%   * Back matter order: Acknowledgements, Funding, Declaration of
%     interests, Author ORCIDs, Appendix, References
%-------------------------------------------------------------------

\documentclass[10pt,twoside]{article}

\usepackage[T1]{fontenc}
\usepackage[utf8]{inputenc}
\usepackage{newtxtext,newtxmath}   % Times-like text and maths, as in JFM
\usepackage[a4paper,textwidth=135mm,textheight=215mm,
            headheight=14pt,headsep=8mm]{geometry}
\usepackage{amsmath}            % amssymb is not needed: newtxmath provides the AMS symbols
\usepackage{bm}
\usepackage{graphicx}
\usepackage{booktabs}
\usepackage{tikz}                  % placeholder figure only
\usepackage{fancyhdr}
\usepackage{titlesec}
\usepackage[authoryear,round,semicolon]{natbib}
\usepackage{xcolor}
\usepackage[hidelinks]{hyperref}

\setcitestyle{aysep={}}            % JFM: (Batchelor 1967), no comma

% --- Emulation of the jfm.cls front-matter macros --------------------
% (delete this whole block when you move to the official jfm.cls)
\makeatletter
\newcommand{\shorttitle}[1]{\def\@jfmshorttitle{#1}}
\newcommand{\shortauthor}[1]{\def\@jfmshortauthor{#1}}
\newcommand{\aff}[1]{\textsuperscript{#1}}
\newcommand{\corresp}[1]{\textsuperscript{$\dagger$}\gdef\@jfmcorresp{#1}}
\newcommand{\email}[1]{Email address for correspondence: \texttt{#1}}
\newcommand{\affiliation}[1]{\def\@jfmaffiliation{#1}}
\def\@jfmshorttitle{}\def\@jfmshortauthor{}\def\@jfmcorresp{}\def\@jfmaffiliation{}
\renewcommand{\maketitle}{%
  \thispagestyle{plain}
  \begingroup
  \def\and{ and }%
  \noindent{\footnotesize\itshape Banner appropriate to article type
    will appear here in typeset article}\par
  \vspace{8mm}
  \begin{center}
    {\Large\bfseries\@title\par}
    \vspace{6mm}
    {\normalsize\@author\par}
    \vspace{3mm}
    {\small\@jfmaffiliation\par}
    \vspace{3mm}
    {\footnotesize(Received xx; revised xx; accepted xx)\par}
  \end{center}
  \vspace{4mm}
  \endgroup
  \renewcommand{\thefootnote}{}%
  \footnotetext{$\dagger$ \@jfmcorresp}%
  \renewcommand{\thefootnote}{\arabic{footnote}}%
}
\pagestyle{fancy}
\fancyhf{}
\fancyhead[LE]{\small\thepage\hfill\textit{\@jfmshortauthor}}
\fancyhead[RO]{\small\textit{\@jfmshorttitle}\hfill\thepage}
\renewcommand{\headrulewidth}{0pt}
\makeatother

\renewenvironment{abstract}{\noindent\small\ignorespaces}{\par\vspace{2mm}}
\newenvironment{keywords}{\noindent\small\textbf{Key words:} \ignorespaces}{\par\vspace{6mm}}
% JFM headings: bold numbered sections, italic subsections, \S refs
\titleformat{\section}{\large\bfseries}{\thesection.}{0.8em}{}
\titlespacing*{\section}{0pt}{3ex plus 1ex minus 0.5ex}{1.5ex plus 0.3ex}
\titleformat{\subsection}{\normalsize\bfseries\itshape}{\thesubsection.}{0.8em}{}
\titlespacing*{\subsection}{0pt}{2ex plus 0.5ex minus 0.2ex}{1ex plus 0.2ex}

% Convenient notation
\newcommand{\Rey}{\mathit{Re}}
\newcommand{\Pran}{\mathit{Pr}}
\newcommand{\D}{\mathrm{D}}
\newcommand{\dd}{\mathrm{d}}

% --- Front matter ----------------------------------------------------
\shorttitle{Wall-bounded turbulence at moderate Reynolds number}
\shortauthor{A. N. Author, B. Collaborator and C. D. Supervisor}

\title{Scaling of near-wall streaks in turbulent channel flow\\
  at moderate Reynolds number}

\author{A. N. Author\aff{1}\corresp{\email{a.author@example.ac.uk}},
  B. Collaborator\aff{2} \and C. D. Supervisor\aff{1}}

\affiliation{\aff{1}Department of Engineering, Example University,
  Trumpington Street, Cambridge CB2 1PZ, UK\\
  \aff{2}Institut de M\'ecanique des Fluides, Universit\'e d'Exemple,
  31400 Toulouse, France}

\begin{document}
\maketitle

\begin{abstract}
Direct numerical simulations of turbulent channel flow are used to
examine how the spanwise spacing of near-wall streaks varies with
friction Reynolds number in the range $\Rey_\tau = 180$--$1000$. The
streak spacing, measured from the first minimum of the two-point
spanwise correlation of streamwise velocity, remains close to one
hundred wall units at $y^+ = 15$ but grows logarithmically with
distance from the wall. A simple model based on the attached-eddy
hypothesis reproduces both trends and predicts the Reynolds-number
dependence of the near-wall peak of the streamwise turbulence
intensity. The results suggest that the inner-layer structure is
universal once an outer-scaled correction is included.
\end{abstract}

\begin{keywords}
turbulent boundary layers, turbulence simulation, turbulence theory
\end{keywords}

% --- Body ------------------------------------------------------------
\section{Introduction}
Streamwise streaks of alternating high- and low-speed fluid are the
most prominent feature of the near-wall region of turbulent shear flows
\citep{Kline1967}. Their mean spanwise spacing of roughly $100$ wall
units is one of the best known empirical constants in wall turbulence
\citep{Smith1983}, and it underpins both the self-sustaining process of
\citet{Hamilton1995} and the minimal-flow-unit simulations of
\citet{Jimenez1991}. Whether this spacing is truly independent of the
Reynolds number, however, is still debated: as $\Rey_\tau$ increases,
large outer-layer motions modulate the near-wall cycle
\citep{Hutchins2007} and may leave an imprint on the streak statistics.

The present paper addresses this question with a set of direct
numerical simulations (DNS) spanning a factor of five in $\Rey_\tau$.
Section~\ref{sec:formulation} states the governing equations and
numerical method, \S\,\ref{sec:results} presents the streak statistics,
and \S\,\ref{sec:model} compares them with an attached-eddy model.
Conclusions are given in \S\,\ref{sec:conclusions}.

\section{Formulation and numerical method}\label{sec:formulation}
We consider incompressible flow between two parallel plates separated
by $2h$, driven by a constant mean pressure gradient. The velocity
$\bm{u} = (u, v, w)$ and pressure $p$ satisfy
\begin{equation}
  \frac{\partial \bm{u}}{\partial t} + (\bm{u}\cdot\nabla)\bm{u}
    = -\nabla p + \frac{1}{\Rey}\nabla^2\bm{u},
  \qquad \nabla\cdot\bm{u} = 0,
  \label{eq:ns}
\end{equation}
with no-slip conditions at $y = \pm h$ and periodic conditions in
$x$ and $z$. Lengths are scaled with $h$ and velocities with the bulk
velocity $U_b$, so that $\Rey = U_b h/\nu$. The friction Reynolds
number $\Rey_\tau = u_\tau h/\nu$, with $u_\tau = (\tau_w/\rho)^{1/2}$,
is the control parameter of interest.

Equations~\eqref{eq:ns} are integrated with a Fourier--Chebyshev
pseudo-spectral method in the wall-normal velocity--vorticity
formulation of \citet{Kim1987}, using a third-order Runge--Kutta scheme
for the nonlinear terms and Crank--Nicolson for the viscous terms.
Table~\ref{tab:cases} summarises the simulations.

\begin{table}
  \centering
  \begin{tabular}{lcccccc}
    \toprule
    Case & $\Rey_\tau$ & $L_x/h$ & $L_z/h$ & $\Delta x^+$ & $\Delta z^+$ & $T u_\tau/h$ \\
    \midrule
    C180  & 182  & $4\pi$ & $2\pi$ & 8.9 & 4.5 & 30 \\
    C550  & 547  & $4\pi$ & $2\pi$ & 8.9 & 4.5 & 15 \\
    C1000 & 1001 & $4\pi$ & $2\pi$ & 8.2 & 4.1 & 10 \\
    \bottomrule
  \end{tabular}
  \caption{Simulation parameters: box dimensions, grid resolution in
    wall units and averaging time.}
  \label{tab:cases}
\end{table}

\section{Results}\label{sec:results}
\subsection{Streak spacing}
The streak spacing $\lambda_z^+$ is defined as twice the spanwise
separation at which the two-point correlation
\begin{equation}
  R_{uu}(\Delta z; y) = \frac{\langle u'(x,y,z)\,u'(x,y,z+\Delta z)\rangle}
                            {\langle u'^2\rangle}
  \label{eq:ruu}
\end{equation}
first reaches its minimum. Figure~\ref{fig:spacing} shows
$\lambda_z^+$ as a function of $y^+$ for the three cases. At
$y^+ = 15$ the spacing is $104 \pm 3$ for all Reynolds numbers,
confirming the classical value. Above $y^+ \approx 30$, however, the
curves separate and follow $\lambda_z^+ \simeq 1.6\,y^+ + 60$ up to a
height that scales with $h$ rather than with $\nu/u_\tau$.

\begin{figure}
  \centering
  % Placeholder plot drawn with TikZ; replace with
  % \includegraphics[width=0.7\textwidth]{spacing.pdf}
  \begin{tikzpicture}[x=0.9cm,y=0.9cm]
    \draw[->] (0,0) -- (8.6,0) node[right] {$y^+$};
    \draw[->] (0,0) -- (0,5.2) node[above] {$\lambda_z^+$};
    \foreach \x/\l in {0/0,2/50,4/100,6/150,8/200}
      \draw (\x,0.1) -- (\x,-0.1) node[below] {\scriptsize \l};
    \foreach \y/\l in {1/100,2/200,3/300,4/400,5/500}
      \draw (0.1,\y) -- (-0.1,\y) node[left] {\scriptsize \l};
    \draw[thick] plot[smooth] coordinates {(0.6,1.04) (1.2,1.1) (2,1.6) (4,2.7) (6,3.4) (8,3.8)};
    \draw[thick,dashed] plot[smooth] coordinates {(0.6,1.04) (1.2,1.12) (2,1.7) (4,3.0) (6,4.0) (8,4.6)};
    \draw[thick,dotted] plot[smooth] coordinates {(0.6,1.04) (1.2,1.14) (2,1.75) (4,3.2) (6,4.3) (8,5.0)};
    \node[anchor=north west,align=left,font=\scriptsize] at (0.3,5.1)
      {\rule{0.8cm}{0.6pt}\ $\Rey_\tau=180$\\
       \tikz\draw[dashed] (0,0)--(0.8,0);\ $\Rey_\tau=550$\\
       \tikz\draw[dotted] (0,0)--(0.8,0);\ $\Rey_\tau=1000$};
  \end{tikzpicture}
  \caption{Spanwise streak spacing as a function of wall distance for
    the three Reynolds numbers of table~\ref{tab:cases}.}
  \label{fig:spacing}
\end{figure}

\subsection{Turbulence intensities}
The near-wall peak of $\langle u'^2\rangle^+$ grows from $7.6$ at
$\Rey_\tau = 180$ to $8.7$ at $\Rey_\tau = 1000$, in agreement with the
logarithmic growth reported by \citet{Hoyas2006} and attributed to the
footprint of outer motions \citep{Hutchins2007}.

\section{An attached-eddy model}\label{sec:model}
Following \citet{Townsend1976}, we represent the near-wall region as a
hierarchy of eddies attached to the wall whose spanwise width is
proportional to their height. A population density
$P(\ell) \propto \ell^{-1}$ for $\ell_0 < \ell < h$ gives
\begin{equation}
  \lambda_z^+(y^+) = \lambda_0^+ + \alpha\,y^+,
  \qquad
  \langle u'^2\rangle^+_{\max} = B_1 - A_1 \ln\!\left(\frac{y^+}{\Rey_\tau}\right),
  \label{eq:model}
\end{equation}
with $\alpha \approx 1.6$ and $A_1 \approx 1.26$ obtained from the
data. The model captures both the invariant spacing at $y^+ = 15$ and
the Reynolds-number growth of the peak intensity.

\section{Conclusions}\label{sec:conclusions}
Near-wall streaks keep their classical spanwise spacing of about
$100$ wall units at $y^+ = 15$ over the Reynolds-number range studied,
while their spacing farther from the wall grows linearly in $y^+$ in a
manner consistent with the attached-eddy hypothesis. The combination
of an invariant inner spacing and an outer-scaled correction accounts
for the observed growth of the near-wall intensity peak. Simulations
at higher $\Rey_\tau$ are needed to test whether the linear growth
saturates.

% --- Back matter (JFM order) ----------------------------------------
\section*{Acknowledgements}
The authors thank the Example University High Performance Computing
Service for computational resources.

\section*{Funding}
This work was supported by the Example Research Council (grant number
EX/A000001/1).

\section*{Declaration of interests}
The authors report no conflict of interest.

\section*{Author ORCIDs}
A. N. Author, https://orcid.org/0000-0000-0000-0001.

\appendix
\section{Derivation of the spacing model}
Integrating the eddy population density over heights between $y$ and
$h$ gives the mean width of eddies that reach height $y$, from which
\eqref{eq:model} follows with $\lambda_0^+$ fixed by the viscous
cut-off $\ell_0$.

% --- References ------------------------------------------------------
% Hand-written in JFM author-year form so the template is
% self-contained. With BibTeX use \bibliographystyle{jfm} from the
% official template and \bibliography{refs}.
\begin{thebibliography}{99}
\bibitem[Hamilton \emph{et al.}(1995)]{Hamilton1995}
  \textsc{Hamilton, J. M., Kim, J. \& Waleffe, F.} 1995 Regeneration
  mechanisms of near-wall turbulence structures. \emph{J. Fluid Mech.}
  \textbf{287}, 317--348.
\bibitem[Hoyas \& Jim\'enez(2006)]{Hoyas2006}
  \textsc{Hoyas, S. \& Jim\'enez, J.} 2006 Scaling of the velocity
  fluctuations in turbulent channels up to $Re_\tau = 2003$.
  \emph{Phys. Fluids} \textbf{18}, 011702.
\bibitem[Hutchins \& Marusic(2007)]{Hutchins2007}
  \textsc{Hutchins, N. \& Marusic, I.} 2007 Evidence of very long
  meandering features in the logarithmic region of turbulent boundary
  layers. \emph{J. Fluid Mech.} \textbf{579}, 1--28.
\bibitem[Jim\'enez \& Moin(1991)]{Jimenez1991}
  \textsc{Jim\'enez, J. \& Moin, P.} 1991 The minimal flow unit in
  near-wall turbulence. \emph{J. Fluid Mech.} \textbf{225}, 213--240.
\bibitem[Kim \emph{et al.}(1987)]{Kim1987}
  \textsc{Kim, J., Moin, P. \& Moser, R.} 1987 Turbulence statistics in
  fully developed channel flow at low Reynolds number. \emph{J. Fluid
  Mech.} \textbf{177}, 133--166.
\bibitem[Kline \emph{et al.}(1967)]{Kline1967}
  \textsc{Kline, S. J., Reynolds, W. C., Schraub, F. A. \& Runstadler,
  P. W.} 1967 The structure of turbulent boundary layers. \emph{J. Fluid
  Mech.} \textbf{30}, 741--773.
\bibitem[Smith \& Metzler(1983)]{Smith1983}
  \textsc{Smith, C. R. \& Metzler, S. P.} 1983 The characteristics of
  low-speed streaks in the near-wall region of a turbulent boundary
  layer. \emph{J. Fluid Mech.} \textbf{129}, 27--54.
\bibitem[Townsend(1976)]{Townsend1976}
  \textsc{Townsend, A. A.} 1976 \emph{The Structure of Turbulent Shear
  Flow}, 2nd edn. Cambridge University Press.
\end{thebibliography}

\end{document}`,
  },
  {
    id: 79,
    title: "AAAI 2027",
    description: "AAAI 2027 author-kit style two-column paper with title block, bold abstract heading and author-year references",
    slug: "aaai-2027",
    previewUrl: "/templates/aaai-2027.pdf",
    category: "Academic",
    seoTitle: "AAAI 2027 LaTeX Template | Free Download & Preview",
    seoDescription:
      "Free AAAI 2027 LaTeX template: two-column AAAI format with title block, abstract, unnumbered sections and author-year references. Add aaai27.sty to submit.",
    code: String.raw`%-------------------------------------------------------------------
% AAAI 2027 paper (AAAI author-kit style, two columns, letterpaper)
%
% IMPORTANT -- OFFICIAL STYLE FILE FOR SUBMISSION
% ----------------------------------------------------------------
% AAAI papers must be submitted with the official style file from the
% AAAI author kit (aaai27.sty for AAAI-27, plus aaai27.bst for BibTeX).
% The author kit is NOT on TeX Live or CTAN; download it from
%   https://aaai.org/conference/aaai/   (Author Kit link on the
%   conference "Call for Papers" / "Submission Instructions" page)
%
% To switch this file to the official kit:
%   1. Put aaai27.sty and aaai27.bst next to this .tex file.
%   2. Replace everything between the two "EMULATION" markers below
%      with the preamble from the kit, which is essentially
%        \documentclass[letterpaper]{article}
%        \usepackage[submission]{aaai27}   % [submission] | (none) for camera-ready
%        \usepackage{times}
%        \usepackage{helvet}
%        \usepackage{courier}
%        \usepackage[hyphens]{url}
%        \usepackage{graphicx}
%        \urlstyle{rm}
%        \def\UrlFont{\rm}
%        \usepackage{natbib}
%        \usepackage{caption}
%        \frenchspacing
%        \setlength{\pdfpagewidth}{8.5in}
%        \setlength{\pdfpageheight}{11in}
%        \pdfinfo{/TemplateVersion (2027.1)}
%   3. Use \bibliographystyle{aaai27} and \bibliography{refs} instead
%      of the hand-written thebibliography at the end.
%   4. Submit the anonymised PDF: the kit prints "Anonymous submission"
%      in the author block when [submission] is active, and the AAAI
%      page limit (7 pages + references for the main track) applies.
%
% What this emulation reproduces so your draft looks right while you
% write: US letter, two 3.3 in columns with a 0.375 in gutter, 0.75 in
% side margins, Times 10 pt body, bold 14 pt centred title, author
% names with footnote-style affiliation markers, bold centred
% "Abstract" heading, unnumbered bold section headings, no page
% numbers, and author-year citations such as (Smith 2020).
%-------------------------------------------------------------------

\documentclass[letterpaper,10pt,twocolumn]{article}

% ======================= EMULATION (begin) ==========================
% Replace this block with the official aaai27.sty preamble.
\usepackage[T1]{fontenc}
\usepackage[utf8]{inputenc}
\usepackage{times}
\usepackage{helvet}
\usepackage{courier}
\usepackage[letterpaper,left=0.75in,right=0.75in,top=0.75in,bottom=1in,
            columnsep=0.375in]{geometry}
\usepackage{amsmath,amssymb}
\usepackage{graphicx}
\usepackage{booktabs}
\usepackage{tikz}                      % placeholder figure only
\usepackage[hyphens]{url}
\usepackage{titlesec}
\urlstyle{rm}
\frenchspacing
\pagestyle{empty}                      % AAAI: no page numbers
\setcounter{secnumdepth}{0}            % AAAI: unnumbered sections
\setlength{\parindent}{10pt}

% Section headings: AAAI uses centred bold 12 pt sections and
% left-aligned bold 11 pt subsections.
\titleformat{\section}{\large\bfseries\centering}{}{0pt}{}
\titlespacing*{\section}{0pt}{12pt plus 2pt minus 2pt}{4pt}
\titleformat{\subsection}{\normalsize\bfseries}{}{0pt}{}
\titlespacing*{\subsection}{0pt}{8pt plus 2pt minus 1pt}{3pt}
\titleformat{\subsubsection}[runin]{\normalsize\bfseries}{}{0pt}{}[.]
\titlespacing*{\subsubsection}{0pt}{6pt}{0.5em}

% Abstract: bold centred heading, body indented 0.2 in on both sides.
\renewenvironment{abstract}
  {\centerline{\bfseries Abstract}\vspace{0.5ex}%
   \begin{list}{}{\setlength{\leftmargin}{0.2in}\setlength{\rightmargin}{0.2in}}%
   \item\relax\small}
  {\end{list}\vspace{1ex}}

% Author-year citations without natbib: \bibitem[Label]{key} makes
% \cite{key} print "(Label)". With the official kit, use natbib's
% \citep and \citet with aaai27.bst instead.
\makeatletter
\renewcommand{\@cite}[2]{(#1\if@tempswa , #2\fi)}
\renewcommand{\@biblabel}[1]{}
\makeatother
% ======================= EMULATION (end) ============================

% --- Title block -----------------------------------------------------
% AAAI format: title in bold 14 pt, then author names on one line with
% superscript affiliation markers, then the affiliations and emails.
% The block is passed to \twocolumn[...] so it spans both columns while
% the abstract stays in the first column, as the AAAI kit does.
% For [submission] (double-blind review) replace the names with
% "Anonymous submission" and remove the emails.

\begin{document}

\twocolumn[%
  \begin{center}
    {\fontsize{14}{17}\selectfont\bfseries Counterfactual Explanations
      for Sequential Decision Making under Partial Observability\par}
    \vspace{10pt}
    {\normalsize
      First Author\textsuperscript{\rm 1},
      Second Author\textsuperscript{\rm 2},
      Third Author\textsuperscript{\rm 1,2}\par}
    \vspace{4pt}
    {\small
      \textsuperscript{\rm 1}Department of Computer Science, Example University\\
      \textsuperscript{\rm 2}Example AI Research Lab\\
      first.author@example.edu, second.author@example.org, third.author@example.edu\par}
    \vspace{14pt}
  \end{center}]

\begin{abstract}
Explaining the decisions of agents that act over time is harder than
explaining a single classification: a different action today changes
every observation the agent receives afterwards. We introduce
\emph{trajectory counterfactuals}, minimal edits to an observation
history that would have led a partially observable policy to a
different action, and show that finding them is NP-hard in general but
tractable for policies with finite-memory controllers. We give an
anytime search algorithm with optimality guarantees, evaluate it on
three POMDP benchmarks and a clinical decision-support task, and report
a user study in which trajectory counterfactuals improved participants'
ability to predict agent behaviour by 23 points over saliency-based
explanations.
\end{abstract}

\section{Introduction}
Autonomous agents are increasingly deployed in settings where people
need to understand why an action was taken: a driver-assistance system
that brakes, a treatment-recommendation system that suggests a drug, a
dialogue agent that escalates to a human. Counterfactual explanations,
which answer the question of what would have had to be different for
the outcome to change \cite{wachter2017}, are attractive because they
are contrastive and actionable. Almost all existing methods, however,
target single-shot classifiers \cite{mothilal2020}.

Sequential decision making breaks the single-shot assumption in two
ways. First, the policy conditions on a history, not an input vector,
so the space of edits is combinatorial in the horizon. Second, under
partial observability the agent's belief, and therefore its action,
depends on the order of observations as well as their values. Our
contributions are:
\begin{itemize}
  \item a formal definition of trajectory counterfactuals for
    finite-state-controller (FSC) policies, with a cost model that
    rewards sparse and temporally local edits;
  \item a hardness result and an anytime branch-and-bound search that is
    exact for FSC policies and approximate for recurrent policies;
  \item an empirical evaluation on standard POMDP benchmarks and a user
    study measuring explanation usefulness.
\end{itemize}

\section{Related Work}
\subsection{Counterfactual explanations}
The counterfactual framework for classifiers was introduced in the
context of the GDPR right to explanation \cite{wachter2017}, and later
work generates diverse, feasible sets of counterfactuals for the same
input \cite{mothilal2020}. Both treat the model as a function of a
fixed-size input vector and therefore do not apply to histories.

\subsection{Explaining sequential agents}
Work on explaining reinforcement-learning agents has focused on
saliency over observations \cite{greydanus2018} and on summarising
policies through representative trajectories \cite{amir2018}. Neither
answers a contrastive question about a specific decision, which is the
gap this paper addresses.

\section{Problem Formulation}
Let $\pi$ be a policy represented by a finite-state controller with
nodes $Q$, transition function $\eta : Q \times O \to Q$ and action
function $\psi : Q \to A$. For a history $h = (o_1, \dots, o_T)$, the
action taken at time $T$ is $\psi(q_T)$ with
$q_t = \eta(q_{t-1}, o_t)$.

\subsubsection{Definition (trajectory counterfactual)}
Given a history $h$, a target action $a' \neq \pi(h)$ and an edit cost
$c : O \times O \to \mathbb{R}_{\ge 0}$, a trajectory counterfactual
is a history $h'$ with $\pi(h') = a'$ that minimises
\begin{equation}
  C(h, h') = \sum_{t=1}^{T} c(o_t, o'_t)
             + \lambda \,\big|\{\, t : o_t \neq o'_t \,\}\big|,
  \label{eq:cost}
\end{equation}
where the second term rewards sparsity and $\lambda \ge 0$ trades it
against the magnitude of individual edits.

\subsubsection{Theorem 1}
Deciding whether a trajectory counterfactual of cost at most $k$
exists is NP-hard for general FSC policies, by reduction from
shortest-common-supersequence; it is solvable in
$O(T\,|Q|\,|O|)$ time when $c$ is uniform.

\section{Method}
We search over edited histories with branch and bound. The state of
the search is $(t, q_t, \text{cost so far})$; because the controller is
deterministic, two partial edits that reach the same $(t, q_t)$ are
interchangeable, so the search runs over at most $T |Q|$ distinct
states. A lower bound on the remaining cost is obtained from the
shortest path in the controller graph from $q_t$ to any node $q$ with
$\psi(q) = a'$, computed once per query. The algorithm is anytime: the
first feasible edit found is reported immediately and improved until
the bound closes. For recurrent policies we quantise the hidden state
and run the same procedure approximately.

\section{Experiments}
\subsection{Setup}
We evaluate on Tiger, RockSample(7,8) and Hallway from the POMDP
literature, and on a sepsis-treatment simulator. Policies are FSCs
with $|Q| \le 64$ obtained by policy iteration. We compare against a
gradient-free edit baseline and a saliency map.

\subsection{Results}
Table~\ref{tab:results} reports cost and run time. Branch and bound
finds the optimum on every FSC benchmark within one second, with 8--14
times lower cost than the baseline. Figure~\ref{fig:anytime} shows
the anytime profile.

\begin{table}[t]
  \centering
  \small
  \begin{tabular}{lrrr}
    \toprule
    Domain & Cost (ours) & Cost (baseline) & Time (s) \\
    \midrule
    Tiger           & 1.0 &  8.3 & 0.01 \\
    RockSample(7,8) & 2.4 & 31.9 & 0.42 \\
    Hallway         & 3.1 & 27.6 & 0.87 \\
    Sepsis          & 4.8 & 40.2 & 2.95 \\
    \bottomrule
  \end{tabular}
  \caption{Mean counterfactual cost and wall-clock time per query,
    averaged over 500 queries per domain.}
  \label{tab:results}
\end{table}

\begin{figure}[t]
  \centering
  % Placeholder drawn with TikZ; replace with
  % \includegraphics[width=0.9\columnwidth]{anytime.pdf}
  \begin{tikzpicture}[x=0.78cm,y=0.65cm]
    \draw[->] (0,0) -- (8.4,0) node[right] {\scriptsize time (s)};
    \draw[->] (0,0) -- (0,4.4) node[above] {\scriptsize cost};
    \foreach \x in {2,4,6,8} \draw (\x,0.1) -- (\x,-0.1) node[below] {\scriptsize \x};
    \foreach \y in {1,2,3,4} \draw (0.1,\y) -- (-0.1,\y) node[left] {\scriptsize \y0};
    \draw[thick] (0.2,4) -- (0.6,4) -- (0.6,2.6) -- (1.4,2.6) -- (1.4,1.5)
      -- (2.6,1.5) -- (2.6,0.9) -- (4.4,0.9) -- (4.4,0.5) -- (8,0.5);
    \draw[dashed] (0,0.45) -- (8,0.45) node[above left] {\scriptsize optimum};
  \end{tikzpicture}
  \caption{Anytime profile on Sepsis: cost of the best counterfactual
    found as a function of search time.}
  \label{fig:anytime}
\end{figure}

\subsection{User study}
Forty participants predicted the agent's next action after seeing
either a saliency map or a trajectory counterfactual. Accuracy rose
from 51\% to 74\%, and 31 of 40 participants preferred the
counterfactual explanation.

\section{Conclusion}
Trajectory counterfactuals extend contrastive explanations to agents
that act over time under partial observability. The search is exact
and fast for finite-state-controller policies and useful in practice
for recurrent ones. Future work will treat stochastic policies and
explanations that edit the environment rather than the observations.

\section{Acknowledgments}
This work was supported by the Example Science Foundation under grant
EX-2027-0042. We thank the anonymous reviewers for their comments.

% --- References ------------------------------------------------------
% AAAI reference style: authors (surname, initials), year, title,
% venue, pages. \bibitem[Label]{key} supplies the author-year label
% that \cite prints in parentheses.
\begin{thebibliography}{}
\bibitem[Amir and Amir 2018]{amir2018}
  Amir, D.; and Amir, O. 2018. HIGHLIGHTS: Summarizing Agent Behavior
  to People. In \emph{Proceedings of the 17th International Conference
  on Autonomous Agents and MultiAgent Systems (AAMAS)}, 1168--1176.
\bibitem[Greydanus et al. 2018]{greydanus2018}
  Greydanus, S.; Koul, A.; Dodge, J.; and Fern, A. 2018. Visualizing
  and Understanding Atari Agents. In \emph{Proceedings of the 35th
  International Conference on Machine Learning (ICML)}, 1792--1801.
\bibitem[Mothilal, Sharma, and Tan 2020]{mothilal2020}
  Mothilal, R. K.; Sharma, A.; and Tan, C. 2020. Explaining Machine
  Learning Classifiers through Diverse Counterfactual Explanations. In
  \emph{Proceedings of the 2020 Conference on Fairness, Accountability,
  and Transparency (FAT*)}, 607--617.
\bibitem[Wachter, Mittelstadt, and Russell 2017]{wachter2017}
  Wachter, S.; Mittelstadt, B.; and Russell, C. 2017. Counterfactual
  Explanations without Opening the Black Box: Automated Decisions and
  the GDPR. \emph{Harvard Journal of Law \& Technology}, 31(2):
  841--887.
\end{thebibliography}

\end{document}`,
  },
  {
    id: 80,
    title: "NeurIPS 2027",
    description: "NeurIPS 2027 style single-column preprint with author block, abstract, sections and paper checklist",
    slug: "neurips-2027",
    previewUrl: "/templates/neurips-2027.pdf",
    category: "Academic",
    seoTitle: "NeurIPS 2027 LaTeX Template | Free Download & Preview",
    seoDescription:
      "Free NeurIPS 2027 LaTeX template: single-column format with author block, abstract, sections and paper checklist. Swap in neurips_2027.sty to submit.",
    code: String.raw`%-------------------------------------------------------------------
% NeurIPS 2027 paper (NeurIPS style, single column, letterpaper, 10pt)
%
% IMPORTANT -- OFFICIAL STYLE FILE FOR SUBMISSION
% ----------------------------------------------------------------
% NeurIPS submissions must use the official style file from the
% conference (neurips_2027.sty) together with its template
% (neurips_2027.tex) and the paper checklist. The style file is NOT on
% TeX Live or CTAN; download the LaTeX style kit from
%   https://neurips.cc/   (Call for Papers -> Style Files)
%
% To switch this file to the official kit:
%   1. Put neurips_2027.sty next to this .tex file.
%   2. Replace everything between the two "EMULATION" markers below with
%        \documentclass{article}
%        \usepackage[preprint]{neurips_2027}
%      The option controls the header/footer and author block:
%        (none)      anonymised submission: "Anonymous Author(s)",
%                    line numbers, "Submitted to ..." footer
%        [preprint]  named authors, "Preprint. Under review." footer
%        [final]     camera-ready: named authors, conference footer
%        [nonatbib]  if you do not want natbib loaded by the style
%   3. Keep the body unchanged: \title, \author with \And / \AND,
%      abstract, sections, and the mandatory checklist all work as in
%      the official template.
%   4. Use \bibliographystyle{plainnat} (or unsrtnat) with
%      \bibliography{refs} instead of the hand-written references.
%   5. Page limit: 9 content pages for the main text; references,
%      appendices and the checklist do not count. Check the current
%      Call for Papers for the exact limit.
%
% What this emulation reproduces while you write: US letter, 10 pt
% Times body on a 5.5 in x 9 in text block, 17 pt bold title, the
% author block laid out with \And side by side, centred bold "Abstract"
% heading with an indented abstract, numbered bold section headings,
% centred page numbers, the "Preprint. Under review." first-page
% footnote, \citet / \citep via natbib, and a paper-checklist section.
%-------------------------------------------------------------------

\documentclass{article}

% ======================= EMULATION (begin) ==========================
% Replace this block with:  \usepackage[preprint]{neurips_2027}
\usepackage[T1]{fontenc}
\usepackage[utf8]{inputenc}
\usepackage{times}
\usepackage[letterpaper,textwidth=5.5in,textheight=9in,
            headheight=12pt,headsep=0.25in,footskip=0.4in]{geometry}
\usepackage{amsmath,amssymb}
\usepackage{graphicx}
\usepackage{booktabs}
\usepackage{tikz}                 % placeholder figure only
\usepackage{titlesec}
\usepackage[numbers,sort&compress]{natbib}
\usepackage{xcolor}
\usepackage[hidelinks]{hyperref}
\usepackage{url}
\usepackage{microtype}
\usepackage{enumitem}

\pagestyle{plain}                 % centred page number, no running head
\setlength{\parindent}{0pt}
\setlength{\parskip}{5.5pt plus 1pt minus 1pt}

% Section headings: NeurIPS uses 12 pt bold sections, 10 pt bold
% subsections, run-in bold paragraphs.
\titleformat{\section}{\large\bfseries}{\thesection}{1em}{}
\titlespacing*{\section}{0pt}{2.0ex plus 0.5ex minus 0.2ex}{1.5ex plus 0.3ex minus 0.2ex}
\titleformat{\subsection}{\normalsize\bfseries}{\thesubsection}{1em}{}
\titlespacing*{\subsection}{0pt}{1.8ex plus 0.5ex minus 0.2ex}{0.8ex plus 0.2ex}
\titleformat{\paragraph}[runin]{\normalsize\bfseries}{}{0pt}{}
\titlespacing*{\paragraph}{0pt}{1.5ex plus 0.5ex minus 0.2ex}{1em}

% Abstract: centred bold heading, text indented 0.5 in on each side.
\renewenvironment{abstract}
  {\vskip 0.075in\centerline{\large\bfseries Abstract}\vspace{0.5ex}%
   \begin{list}{}{\setlength{\leftmargin}{0.5in}\setlength{\rightmargin}{0.5in}}%
   \item\relax}
  {\end{list}\vskip 1ex}

% Author block: \And places the next author beside the previous one,
% \AND starts a new row, exactly as in neurips_2027.sty.
\makeatletter
\def\And{\end{tabular}\hfil\linebreak[0]\hfil\begin{tabular}[t]{c}}
\def\AND{\end{tabular}\\[1.5ex]\begin{tabular}[t]{c}}
\renewcommand{\maketitle}{%
  \begin{center}
    {\LARGE\bfseries\@title\par}
    \vskip 0.25in
    {\normalsize\begin{tabular}[t]{c}\@author\end{tabular}\par}
  \end{center}
  \vskip 0.3in
  % First-page notice as in the [preprint] option. For the anonymised
  % submission the official style prints "Submitted to 41st Conference
  % on Neural Information Processing Systems (NeurIPS 2027)".
  \begingroup\renewcommand{\thefootnote}{}%
  \footnotetext{Preprint. Under review.}\endgroup
}
\makeatother
% ======================= EMULATION (end) ============================

\title{Inference-Budget Scaling Laws for\\
  Retrieval-Augmented Language Models}

% Anonymised submission: replace the whole \author{...} with
%   \author{Anonymous Author(s)\\ Affiliation\\ Address\\ \texttt{email}}
\author{%
  First Author \\
  Department of Computer Science \\
  Example University \\
  \texttt{fauthor@example.edu}
  \And
  Second Author \\
  Example AI Lab \\
  \texttt{sauthor@example.org}
  \And
  Third Author \\
  Department of Statistics \\
  Example University \\
  \texttt{tauthor@example.edu}
}

\begin{document}

\maketitle

\begin{abstract}
Retrieval augmentation lets a language model consult an external
corpus at inference time, trading parameters for lookups. We study how
downstream loss scales when the total inference cost, counting both
forward-pass FLOPs and retrieved tokens, is held fixed. Across 42
models from 70M to 7B parameters and corpora from 1B to 1T tokens, we
find that loss follows a two-term power law in model size and
retrieval depth, with an interaction term that favours retrieval over
parameters once the corpus exceeds roughly ten times the pre-training
set. The fitted law predicts the loss of held-out configurations within
1.2\%, and suggests that at a fixed budget the compute-optimal
allocation shifts from parameters to retrieval as corpora grow.
\end{abstract}

\section{Introduction}
Scaling laws relate the loss of a language model to its parameter
count, training tokens and compute, and have guided the design of
most recent large models \citep{kaplan2020,hoffmann2022}. Retrieval
augmentation \citep{borgeaud2022,lewis2020} adds a fourth axis: the
amount of external text a model can consult at inference time. The
usual argument for retrieval is that it stores facts in a corpus
rather than in weights, but we lack a quantitative account of
\emph{when} this is the better use of a fixed inference budget.

This paper asks a simple question: for a fixed cost per query, how
should one split spending between model parameters and retrieved
context? We make three contributions.
\begin{enumerate}[leftmargin=*,itemsep=2pt]
  \item We train a grid of retrieval-augmented models spanning two
    orders of magnitude in size and three in corpus scale, and
    measure loss under a unified cost model (Section~\ref{sec:setup}).
  \item We fit a parametric scaling law with an interaction term and
    show it extrapolates to held-out configurations
    (Section~\ref{sec:law}).
  \item We derive the budget-optimal allocation and show that it
    crosses over from parameters to retrieval as corpus size grows
    (Section~\ref{sec:optimal}).
\end{enumerate}

\section{Related work}
Neural scaling laws were established by \citet{kaplan2020} and refined
by \citet{hoffmann2022}, who showed that model size and training
tokens should grow together. Retrieval-augmented models include REALM,
RAG \citep{lewis2020} and RETRO \citep{borgeaud2022}; RETRO reported
that retrieval benefits persist across model sizes but did not fit a
joint law. Our work combines the two lines by treating retrieval depth
as a scaled quantity with its own exponent.

\section{Experimental setup}\label{sec:setup}
\paragraph{Models.} Decoder-only transformers with 70M, 160M, 410M,
1B, 2.8B and 7B parameters, each trained on 300B tokens. A
cross-attention retrieval block after every third layer attends to
$k$ chunks of 64 tokens returned by a frozen dense retriever.

\paragraph{Cost model.} The inference cost of a query is
\begin{equation}
  C = 2N\,(L + kR) + c_{\mathrm{idx}}\,\log_2 |\mathcal{D}|,
  \label{eq:cost}
\end{equation}
where $N$ is the parameter count, $L$ the prompt length, $k$ the
retrieval depth, $R$ the chunk length, $|\mathcal{D}|$ the corpus size
in chunks and $c_{\mathrm{idx}}$ the index lookup cost. We sweep
$k \in \{0, 2, 5, 10, 20, 50\}$ and $|\mathcal{D}| \in \{10^9, 10^{10},
10^{11}, 10^{12}\}$ tokens.

\section{A scaling law with retrieval}\label{sec:law}
We fit the held-out loss with
\begin{equation}
  \mathcal{L}(N, k, D) = E + \frac{A}{N^{\alpha}}
    + \frac{B}{(1 + k\,D^{\gamma})^{\beta}}
    - \frac{G\,\log D}{N^{\alpha}}\,\mathbb{I}[k > 0],
  \label{eq:law}
\end{equation}
where $E$ is the irreducible loss and the last term captures the
interaction between retrieval and model size. Table~\ref{tab:fit}
reports the fitted exponents; Figure~\ref{fig:iso} shows iso-loss
contours in the $(N, k)$ plane for a 100B-token corpus.

\begin{table}[t]
  \caption{Fitted parameters of Equation~\eqref{eq:law} with bootstrap
    standard errors over 200 resamples.}
  \label{tab:fit}
  \centering
  \begin{tabular}{lcc}
    \toprule
    Parameter & Estimate & Std.\ error \\
    \midrule
    $\alpha$ (model size)      & 0.076 & 0.004 \\
    $\beta$ (retrieval depth)  & 0.21  & 0.02  \\
    $\gamma$ (corpus size)     & 0.18  & 0.03  \\
    $G$ (interaction)          & 0.011 & 0.002 \\
    $E$ (irreducible)          & 1.69  & 0.01  \\
    \bottomrule
  \end{tabular}
\end{table}

\begin{figure}[t]
  \centering
  % Placeholder drawn with TikZ; replace with
  % \includegraphics[width=0.7\linewidth]{isoloss.pdf}
  \begin{tikzpicture}[x=1cm,y=1cm]
    \draw[->] (0,0) -- (8.4,0) node[below,yshift=-10pt] {\small parameters $N$ (log)};
    \draw[->] (0,0) -- (0,4.4) node[above] {\small depth $k$ (log)};
    \foreach \x/\l in {1/70M,3/410M,5/2.8B,7/7B}
      \draw (\x,0.1) -- (\x,-0.1) node[below] {\scriptsize \l};
    \foreach \y/\l in {1/2,2/5,3/20,4/50}
      \draw (0.1,\y) -- (-0.1,\y) node[left] {\scriptsize \l};
    \foreach \s/\lab in {1.0/2.4, 2.2/2.2, 3.4/2.0, 4.6/1.9}{
      \draw[thick,gray!70!black] plot[smooth] coordinates
        {(\s,4.2) (\s+0.6,2.6) (\s+1.6,1.4) (\s+3.4,0.5)};
      \node[font=\scriptsize,fill=white,inner sep=1pt] at (\s+0.75,2.4) {\lab};
    }
    \draw[dashed,thick] (0.8,0.6) -- (7.6,3.9) node[above left,font=\scriptsize] {budget-optimal};
  \end{tikzpicture}
  \caption{Iso-loss contours predicted by Equation~\eqref{eq:law} for a
    100B-token corpus. The dashed line is the budget-optimal
    allocation of Section~\ref{sec:optimal}.}
  \label{fig:iso}
\end{figure}

\section{Budget-optimal allocation}\label{sec:optimal}
Minimising \eqref{eq:law} subject to the cost \eqref{eq:cost} gives a
closed-form optimum for $k$ as a function of $N$ and $D$. The optimal
retrieval depth grows as $D^{\gamma/(1+\beta)}$, and the crossover
corpus size at which retrieval tokens are worth more than parameters
is $D^{*} \approx 10 \times$ the pre-training set for every model size
in our grid. Below $D^{*}$ the best use of extra budget is a larger
model; above it, deeper retrieval.

\section{Limitations}
Our cost model counts FLOPs and tokens but not latency or memory
traffic, which may favour parameters on some hardware. The grid stops
at 7B parameters and 1T tokens, so the law is extrapolated beyond
that. All corpora are English web text.

\section{Conclusion}
We presented a scaling law for retrieval-augmented language models
under a fixed inference budget and showed that the budget-optimal
split shifts from parameters toward retrieval as the corpus grows.
The law is simple enough to guide allocation decisions before
training and accurate enough to predict held-out configurations.

\begin{thebibliography}{9}
% Hand-written numeric references in plainnat form. With the official
% kit use \bibliographystyle{plainnat} and a .bib file.
\bibitem[Borgeaud et~al.(2022)]{borgeaud2022}
  S.~Borgeaud, A.~Mensch, J.~Hoffmann, et~al.
  Improving language models by retrieving from trillions of tokens.
  In \emph{International Conference on Machine Learning (ICML)}, 2022.
\bibitem[Hoffmann et~al.(2022)]{hoffmann2022}
  J.~Hoffmann, S.~Borgeaud, A.~Mensch, et~al.
  Training compute-optimal large language models.
  In \emph{Advances in Neural Information Processing Systems (NeurIPS)}, 2022.
\bibitem[Kaplan et~al.(2020)]{kaplan2020}
  J.~Kaplan, S.~McCandlish, T.~Henighan, et~al.
  Scaling laws for neural language models.
  \emph{arXiv preprint arXiv:2001.08361}, 2020.
\bibitem[Lewis et~al.(2020)]{lewis2020}
  P.~Lewis, E.~Perez, A.~Piktus, et~al.
  Retrieval-augmented generation for knowledge-intensive NLP tasks.
  In \emph{Advances in Neural Information Processing Systems (NeurIPS)}, 2020.
\end{thebibliography}

\appendix
\section{Additional results}
Appendices do not count toward the page limit. Put extended tables,
proofs and implementation details here.

% --- NeurIPS paper checklist ----------------------------------------
% NeurIPS requires the checklist to be included after the references
% and appendices. The official template ships the full list of
% questions with [Yes] / [No] / [NA] answers and a justification for
% each; copy it from neurips_2027.tex. The items below show the format.
\section*{NeurIPS Paper Checklist}
\begin{enumerate}[leftmargin=*,itemsep=4pt]
  \item \textbf{Claims.} Do the main claims made in the abstract and
    introduction accurately reflect the paper's contributions and scope?\\
    Answer: \textbf{[Yes]}\\
    Justification: The abstract states the fitted law, its accuracy on
    held-out configurations and the crossover result, all of which are
    supported in Sections~\ref{sec:law} and \ref{sec:optimal}.
  \item \textbf{Limitations.} Does the paper discuss the limitations of
    the work performed by the authors?\\
    Answer: \textbf{[Yes]}\\
    Justification: See the Limitations section.
  \item \textbf{Theory assumptions and proofs.} For each theoretical
    result, does the paper provide the full set of assumptions and a
    complete proof?\\
    Answer: \textbf{[NA]}\\
    Justification: The paper reports an empirical fit; no theorems are
    claimed.
  \item \textbf{Experimental result reproducibility.} Does the paper
    fully disclose all the information needed to reproduce the main
    experimental results?\\
    Answer: \textbf{[Yes]}\\
    Justification: Model sizes, training tokens, retrieval depths and
    the cost model are given in Section~\ref{sec:setup}; code and
    fitted parameters are released with the paper.
  \item \textbf{Open access to data and code.} Does the paper provide
    open access to the data and code?\\
    Answer: \textbf{[Yes]}\\
    Justification: An anonymised repository is linked in the
    supplementary material.
  \item \textbf{Error bars.} Does the paper report error bars or other
    information about the statistical significance of the
    experiments?\\
    Answer: \textbf{[Yes]}\\
    Justification: Table~\ref{tab:fit} gives bootstrap standard errors.
  \item \textbf{Compute resources.} Does the paper provide sufficient
    information on the compute resources needed?\\
    Answer: \textbf{[Yes]}\\
    Justification: GPU hours per model are listed in
    Appendix~A.
  \item \textbf{Code of ethics and broader impacts.} Does the research
    conform with the NeurIPS Code of Ethics, and does the paper discuss
    societal impacts?\\
    Answer: \textbf{[Yes]}\\
    Justification: The work is methodological; impacts are discussed
    in the Limitations section.
\end{enumerate}

\end{document}`,
  },

  {
    id: 81,
    title: "ATS-Friendly Resume Template",
    description: "Single-column plain-text resume that applicant tracking systems parse cleanly: standard headings, no tables, icons or columns",
    slug: "ats-resume",
    previewUrl: "/templates/ats-resume.pdf",
    category: "Resume & CV",
    seoTitle: "ATS-Friendly Resume Template (LaTeX) | Free Download",
    seoDescription:
      "Free ATS-friendly resume template in LaTeX: single column, standard headings, real text, no tables or icons so parsers read it right. Preview and download.",
    code: String.raw`%-------------------------------------------------------------------
% ATS-friendly resume (one page, letterpaper, 11pt)
%
% Applicant tracking systems (ATS) do not "see" your PDF; they flatten
% it to plain text and then look for section names, job titles, dates
% and keywords. Every choice below exists to make that extraction
% clean and predictable:
%
%   * single column         -> text is read top to bottom in order
%   * standard headings     -> "Experience", "Education" are what parsers match
%   * real text only        -> no icons, images, skill bars or text in graphics
%   * no tables/multicols   -> table cells and columns get merged or reordered
%   * no header/footer      -> many parsers discard page furniture entirely
%   * standard pdfLaTeX font -> glyphs map to the right Unicode characters
%   * \pdfgentounicode      -> ligatures such as "fi" copy as "f" + "i"
%
% Edit the content between \begin{document} and \end{document}.
% Keep it to one page: trim bullets before shrinking the font.
%-------------------------------------------------------------------

\documentclass[letterpaper,11pt]{article}

% Margins between 0.6in and 0.75in keep the page dense without
% letting text run into the printable edge (some parsers crop it).
\usepackage[margin=0.65in,top=0.55in,bottom=0.55in]{geometry}

% T1 encoding + utf8 input: accented names (José, Müller) are stored
% as single characters that parsers and recruiters' search can find.
\usepackage[T1]{fontenc}
\usepackage[utf8]{inputenc}
\usepackage{lmodern}        % Latin Modern: a standard Type 1 font, no fontspec needed

% Tight bullet lists without any custom bullet glyphs.
\usepackage{enumitem}

% Clickable email / LinkedIn / GitHub with no coloured boxes.
% hidelinks keeps the printed output plain black.
\usepackage[hidelinks]{hyperref}

% Map every glyph (including ligatures like fi, fl, --) to its Unicode
% code point so copy-paste and ATS extraction yield the typed text.
% Both settings are pdfTeX primitives; the \ifdefined guards let the
% file still compile unchanged if you pick XeLaTeX or LuaLaTeX.
\ifdefined\pdfgentounicode
  \input{glyphtounicode}
  \pdfgentounicode=1
\fi

% pdfTeX normally encodes word gaps as positioning only; parsers then
% guess where the spaces are. This writes a real space character into
% the PDF at every word gap (including before right-aligned dates), so
% "Senior Engineer" and "Jan 2023" can never be glued together.
\ifdefined\pdfinterwordspaceon
  \pdfinterwordspaceon
\fi

% Embed title/author metadata; some ATS read it as the candidate name.
\hypersetup{
  pdftitle={Alex Rivera - Resume},
  pdfauthor={Alex Rivera},
}

% No page numbers (page furniture is often discarded or misread).
\pagestyle{empty}

% No paragraph indentation, no stretched word spacing.
\setlength{\parindent}{0pt}
\setlength{\parskip}{0pt}
\raggedright

% --- Section headings -----------------------------------------------
% Plain bold heading in capitals followed by a thin rule. We avoid
% titlesec and \section altogether: the heading is ordinary body text
% with no numbering, no running headers, nothing a parser could mis-tag.
\newcommand{\resumesection}[1]{%
  \vspace{7pt}%
  \noindent{\large\bfseries\MakeUppercase{#1}}\par\nobreak
  \vspace{-7pt}\noindent\rule{\textwidth}{0.6pt}\par\nobreak
  \vspace{2pt}}

% --- Entry helpers -------------------------------------------------
% \entry{Title or Organisation}{Right-hand text (location or dates)}
% \hfill pushes dates to the right margin on the SAME line, so the
% extracted text reads "Senior Engineer   Jan 2023 - Present".
\newcommand{\entry}[2]{%
  \vspace{4pt}%
  \noindent\textbf{#1} \hfill #2\par}
% \subentry{Organisation or Degree}{Location}
\newcommand{\subentry}[2]{%
  \noindent\textit{#1} \hfill #2\par}

% Compact bullets using the plain ASCII-safe \textbullet.
\setlist[itemize]{leftmargin=0.18in,itemsep=1pt,parsep=0pt,topsep=2pt,partopsep=0pt,label=\textbullet}

\begin{document}

%-----------------------------------------------------------------------
% HEADER: name and a single contact line in the body (NOT a page header)
\begin{center}
  {\LARGE\bfseries Alex Rivera}\\[3pt]
  Seattle, WA \textbar{}
  (206) 555-0142 \textbar{}
  \href{mailto:alex.rivera@example.com}{alex.rivera@example.com} \textbar{}
  \href{https://linkedin.com/in/alexrivera}{linkedin.com/in/alexrivera}
\end{center}

%-----------------------------------------------------------------------
\resumesection{Summary}

Software engineer with 6 years of experience building distributed backend
services and developer tooling in Go, Python and TypeScript. Led a
four-person team that cut API latency by 40\% and shipped a payments
platform processing \$120M per year. Seeking a senior backend role on a
platform or infrastructure team.

%-----------------------------------------------------------------------
\resumesection{Experience}

\entry{Senior Software Engineer}{January 2023 -- Present}
\subentry{Northwind Logistics}{Seattle, WA}
\begin{itemize}
  \item Designed a Go microservice platform serving 25,000 requests per second, cutting p95 API latency by 40\%
  \item Led four engineers through a monolith-to-Kubernetes migration with zero customer-facing downtime
  \item Built an event-driven order pipeline on Kafka and PostgreSQL that handles 2 million shipments a month
  \item Introduced SLOs and on-call runbooks, cutting mean time to recovery from 55 to 18 minutes
\end{itemize}

\entry{Software Engineer}{June 2020 -- December 2022}
\subentry{Cascade Payments}{Portland, OR}
\begin{itemize}
  \item Developed a PCI-compliant payments API in Python (FastAPI) that settles \$120M a year
  \item Implemented idempotent retry and reconciliation jobs that reduced failed settlements by 92\%
  \item Wrote integration tests and GitHub Actions pipelines, raising backend test coverage from 48\% to 85\%
\end{itemize}

\entry{Software Engineering Intern}{May 2019 -- August 2019}
\subentry{Cascade Payments}{Portland, OR}
\begin{itemize}
  \item Built a React and TypeScript dashboard used daily by 30 support agents to trace transactions
\end{itemize}

%-----------------------------------------------------------------------
\resumesection{Education}

\entry{Bachelor of Science in Computer Science}{September 2016 -- May 2020}
\subentry{University of Washington}{Seattle, WA}
\begin{itemize}
  \item GPA 3.8/4.0; coursework in distributed systems, databases, algorithms and machine learning
\end{itemize}

%-----------------------------------------------------------------------
\resumesection{Skills}

% One category per line; plain comma-separated keywords are what
% keyword-matching ATS compare against the job description.
\textbf{Languages:} Go, Python, TypeScript, SQL, Java\par
\textbf{Backend:} REST and gRPC APIs, microservices, Kafka, PostgreSQL, Redis, event-driven architecture\par
\textbf{Cloud and DevOps:} AWS (EC2, Lambda, RDS, S3), Kubernetes, Docker, Terraform, GitHub Actions\par
\textbf{Practices:} Agile/Scrum, test-driven development, code review, observability (Prometheus, Grafana)\par

%-----------------------------------------------------------------------
\resumesection{Certifications}

\entry{AWS Certified Solutions Architect -- Associate}{March 2024}
\entry{Certified Kubernetes Application Developer (CKAD)}{November 2022}

%-----------------------------------------------------------------------
\resumesection{Projects}

\entry{OpenLedger (open source)}{2024 -- Present}
\begin{itemize}
  \item Maintain a double-entry accounting library in Go (1,200 GitHub stars) with a PostgreSQL backend and CLI
\end{itemize}

\entry{Latency Lab}{2023}
\begin{itemize}
  \item Built a Python load-testing toolkit that replays production traffic and charts p50/p95/p99 latency per endpoint
\end{itemize}

\end{document}`,
  },

  {
    id: 82,
    title: "MLA Works Cited Page",
    description: "MLA 9 works cited page with running header, double spacing, hanging indent and eight sample entries",
    slug: "mla-works-cited",
    previewUrl: "/templates/mla-works-cited.pdf",
    category: "Academic",
    seoTitle: "MLA Works Cited Page LaTeX Template | Free Download",
    seoDescription:
      "Free MLA works cited page template in LaTeX (MLA 9): 1-inch margins, double spacing, hanging indent, running header and eight correctly formatted entries.",
    code: String.raw`% MLA 9 Works Cited Page
% ----------------------
% A standalone works cited page that follows the MLA Handbook, 9th edition:
%   - letter paper, 1-inch margins on all sides
%   - 12-point Times-style text, double spaced throughout
%   - running header with your last name and the page number, top right
%   - the heading "Works Cited" centered, not bold, not underlined
%   - every entry flush left with a 0.5-inch hanging indent
%   - entries alphabetised by the first element (author, or title if no author)
%   - text left-aligned (not justified) with automatic hyphenation off, as the
%     MLA asks; URLs break only after punctuation such as / and .
%
% Write each entry with \entry{...}. Put titles of self-contained works
% (books, films, websites, journals) in \textit{...} and titles of works
% inside a container (articles, chapters, web pages) in “curly quotation marks”.
% MLA 9 drops http:// and https:// from URLs; a DOI is written as
% https://doi.org/... in full.
%
% To append this page to an essay instead of compiling it on its own, copy
% everything between \begin{document} and \end{document} to the end of your
% paper after a \newpage. If you compile it separately but it follows, say,
% a seven-page essay, uncomment the \setcounter{page}{8} line below.
%
% Prefer automated citations? biblatex has an MLA style:
%   \usepackage[style=mla,backend=biber]{biblatex}
%   \addbibresource{refs.bib}   ...   \printbibliography[title={Works Cited}]
% (install biblatex-mla; compile with biber in between pdflatex runs).

\documentclass[12pt,letterpaper]{article}

\usepackage[T1]{fontenc}
\usepackage[utf8]{inputenc}
\usepackage[margin=1in,headheight=15pt,headsep=21pt]{geometry}
\usepackage{newtxtext}      % Times-like 12 pt text font (MLA asks for a legible serif such as Times New Roman)
\usepackage{setspace}       % double spacing
\usepackage{fancyhdr}       % running header: Last name + page number
\usepackage[hidelinks]{hyperref}   % also loads url, which lets URLs break after / . _ etc.
\urlstyle{same}             % URLs and DOIs in the body font, not typewriter

% --- Your last name, printed in the running header ---
\newcommand{\lastname}{Smith}

% --- Page layout ---
\doublespacing
\raggedright               % MLA: do not justify the right margin
\hyphenpenalty=10000       % MLA: turn automatic hyphenation off
\frenchspacing             % single space after periods, as in a word processor
\setlength{\parindent}{0pt}
\setlength{\parskip}{0pt}
\pagestyle{fancy}
\fancyhf{}
\fancyhead[R]{\lastname\ \thepage}
\renewcommand{\headrulewidth}{0pt}
% \setcounter{page}{8}      % uncomment if this page follows a 7-page essay

% --- One works cited entry: flush left, 0.5 in hanging indent ---
\newcommand{\entry}[1]{%
  \par\noindent\hangindent=0.5in\hangafter=1 #1\par}

\begin{document}

{\centering Works Cited\par}   % plain text, same size as the body; \centering adds no extra space

% Entries go in alphabetical order by the first word (ignore A, An, The).

% Book with an editor
\entry{Austen, Jane. \textit{Pride and Prejudice}. Edited by Pat Rogers, Cambridge UP, 2006.}

% Chapter or essay in an edited book
\entry{Butler, Judith. “Performative Acts and Gender Constitution: An Essay in Phenomenology and Feminist Theory.” \textit{Performing Feminisms: Feminist Critical Theory and Theatre}, edited by Sue-Ellen Case, Johns Hopkins UP, 1990, pp. 270--82.}

% Translated book
\entry{Calvino, Italo. \textit{Invisible Cities}. Translated by William Weaver, Harcourt, 1974.}

% Journal article with a DOI
\entry{Kirschenbaum, Matthew G. “What Is Digital Humanities and What's It Doing in English Departments?” \textit{ADE Bulletin}, no.\ 150, 2010, pp. 55--61, \url{https://doi.org/10.1632/ade.150.55}.}

% Newspaper article read online
\entry{Manjoo, Farhad. “It's Time to Panic about Privacy.” \textit{The New York Times}, 10 Apr. 2019, \url{www.nytimes.com/interactive/2019/04/10/opinion/internet-data-privacy.html}.}

% Journal article from a print issue
\entry{Moretti, Franco. “Conjectures on World Literature.” \textit{New Left Review}, no.\ 1, Jan.--Feb. 2000, pp. 54--68.}

% Film (no author: alphabetise by title)
\entry{\textit{Parasite}. Directed by Bong Joon-ho, CJ Entertainment, 2019.}

% Page on a website with an organisation as author and an access date
\entry{Purdue Online Writing Lab. “MLA Formatting and Style Guide.” \textit{Purdue OWL}, Purdue U, \url{owl.purdue.edu/owl/research_and_citation/mla_style/mla_formatting_and_style_guide/mla_formatting_and_style_guide.html}. Accessed 18 Oct. 2026.}

\end{document}`,
  },

  {
    id: 83,
    title: "Annotated Bibliography",
    description: "APA 7 annotated bibliography with hanging-indent references, indented annotations, double spacing and a one-line switch to MLA 9",
    slug: "annotated-bibliography",
    previewUrl: "/templates/annotated-bibliography.pdf",
    category: "Academic",
    seoTitle: "Annotated Bibliography Template (APA 7 & MLA 9) | Free LaTeX",
    seoDescription:
      "Free LaTeX annotated bibliography template: APA 7 with one-line switch to MLA 9, hanging indents, indented annotations, double spacing and three examples.",
    code: String.raw`% Annotated Bibliography (APA 7, with an MLA 9 switch)
% ----------------------------------------------------
% A standalone annotated bibliography that follows the APA Publication
% Manual, 7th edition, section 9.51:
%   - letter paper, 1-inch margins on all sides
%   - 12-point Times-style text, double spaced throughout, left-aligned
%   - page number top right (APA student papers have no running head)
%   - the heading "Annotated Bibliography" centered and bold
%   - each reference flush left with a 0.5-inch hanging indent, in
%     alphabetical order by the first author's surname
%   - each annotation as its own paragraph indented 0.5 inch from the left
%     margin (the same indent as a block quotation), flush left within it
%
% Write each source as \entry{...} immediately followed by \annotation{...}.
% Keep annotations to one paragraph of 100-150 words unless your instructor
% asks for more: summary of the source, evaluation of its reliability, and
% how it fits your project.
%
% SWITCH TO MLA 9: change \mlafalse to \mlatrue below. The running header
% becomes "Last name page", the four-line MLA heading (name, instructor,
% course, date) is printed at the top left of the first page, the title
% becomes plain text, and the \ifmla branches in the body print MLA-style
% references (Author, Title, container, date, location) in place of the APA
% ones. The annotation paragraphs are the same in both styles. Set \lastname
% and the four heading lines to your own details for MLA.
%
% Prefer automated citations? biblatex can print annotations from the
% "annotation" field of your .bib file:
%   \usepackage[style=apa,backend=biber]{biblatex}   % or style=mla
%   \addbibresource{refs.bib}
%   \DeclareFieldFormat{annotation}{\par\leftskip=0.5in #1\par}
%   \renewbibmacro*{finentry}{\finentry\printfield{annotation}}
%   ... \printbibliography[title={Annotated Bibliography}]

\documentclass[12pt,letterpaper]{article}

\usepackage[T1]{fontenc}
\usepackage[utf8]{inputenc}
\usepackage[margin=1in,headheight=15pt,headsep=21pt]{geometry}
\usepackage{newtxtext}      % Times-like 12 pt text font (APA and MLA both accept Times New Roman)
\usepackage{setspace}       % double spacing
\usepackage{fancyhdr}       % page number (and last name for MLA) in the header
\usepackage[hidelinks]{hyperref}   % also loads url, which lets URLs and DOIs break after / . _ etc.
\urlstyle{same}             % URLs and DOIs in the body font, not typewriter

% ===== STYLE SWITCH =====
\newif\ifmla
\mlafalse                   % APA 7 (default). Change to \mlatrue for MLA 9.
\newcommand{\lastname}{Smith}   % used only in the MLA running header
\newcommand{\mlaheading}{%       % MLA first-page heading: name, instructor, course, date
  Jordan \lastname\\
  Professor Lee\\
  ENG 101\\
  19 October 2026\par}

% --- Page layout (shared by both styles) ---
\doublespacing
\raggedright               % APA 7 and MLA 9: left-aligned, uneven right margin
\hyphenpenalty=10000       % APA 7 and MLA 9: no automatic hyphenation at line ends
\frenchspacing             % one space after periods
\setlength{\parindent}{0pt}
\setlength{\parskip}{0pt}
\pagestyle{fancy}
\fancyhf{}
\ifmla
  \fancyhead[R]{\lastname\ \thepage}   % MLA: last name and page number
\else
  \fancyhead[R]{\thepage}              % APA student paper: page number only
\fi
\renewcommand{\headrulewidth}{0pt}

% --- One reference: flush left, 0.5 in hanging indent ---
\newcommand{\entry}[1]{%
  \par\noindent\hangindent=0.5in\hangafter=1 #1\par}

% --- The annotation: one paragraph, indented 0.5 in from the left margin ---
\newcommand{\annotation}[1]{%
  \par{\leftskip=0.5in\noindent #1\par}}

\begin{document}

% Heading: APA wants section labels bold and centered; MLA wants the four-line
% heading flush left, then the title in plain text.
\ifmla
  \mlaheading
  {\centering Annotated Bibliography\par}
\else
  {\centering\textbf{Annotated Bibliography}\par}
\fi

% Sources go in alphabetical order by the first author's surname (or by the
% first word of the title when there is no author). Each \entry is followed
% by its \annotation. The three sources below are fictional examples.

% 1. Journal article with a DOI (two authors)
\ifmla
\entry{Halvorsen, Ingrid, and Tomás Reyes. “Sleep Timing and Working Memory in First-Year Undergraduates.” \textit{Journal of Student Learning Research}, vol. 14, no. 2, 2023, pp. 115--32, \url{https://doi.org/10.0000/jslr.2023.0142}.}
\else
\entry{Halvorsen, I., \& Reyes, T. (2023). Sleep timing and working memory in first-year undergraduates. \textit{Journal of Student Learning Research, 14}(2), 115--132. \url{https://doi.org/10.0000/jslr.2023.0142}}
\fi
\annotation{Halvorsen and Reyes report a semester-long study of 212 first-year undergraduates that tracked bedtime with wrist actigraphy and measured working memory with a digit-span task every four weeks. Students whose bedtimes varied by more than ninety minutes across the week scored lower on every test than consistent sleepers, even when total sleep time was the same. The sample is large and the measures are objective, but all participants came from one campus and the authors do not control for caffeine or screen use, which they acknowledge as a limitation. The article is the most rigorous evidence in this bibliography for the claim that sleep regularity, not only sleep length, affects learning, and it supplies the working-memory data on which the second section of my paper rests.}

% 2. Book (one author)
\ifmla
\entry{Okafor, Nneka. \textit{Rest and Recall: How Sleep Shapes Student Learning}. Example UP, 2021.}
\else
\entry{Okafor, N. (2021). \textit{Rest and recall: How sleep shapes student learning}. Example University Press.}
\fi
\annotation{This book surveys fifty years of research on sleep and memory for a general academic audience. Its early chapters explain the consolidation cycle in plain language; the later chapters review field studies of students in secondary schools and universities and end with practical recommendations for timetabling and residence life. Okafor writes clearly and cites her sources fully, but the book favours breadth over depth, and the summaries of individual studies are too brief to assess their methods. It is best read as a map of the literature rather than as evidence in itself. For my paper it provides the historical background for the introduction and a useful vocabulary for distinguishing consolidation from retrieval, which the journal articles assume rather than define.}

% 3. Web page published by the organisation that wrote it. APA: organisation
%    as author, site name omitted because it is the same as the author. MLA:
%    start with the title and give the site as the container.
\ifmla
\entry{“Study Habits and Sleep: A Guide for First-Year Students.” \textit{Sleep Research Collective}, 8 Mar. 2024, \url{www.example.org/sleep-guide}.}
\else
\entry{Sleep Research Collective. (2024, March 8). \textit{Study habits and sleep: A guide for first-year students}. \url{https://www.example.org/sleep-guide}}
\fi
\annotation{This guide, published by a nonprofit that runs sleep workshops on university campuses, condenses advice from the research literature into a short checklist for new students: fixed wake times, a screen-free hour before bed, and short afternoon naps instead of all-night study sessions. The page cites the studies it draws on and was updated in 2024, but it offers no original data and simplifies some findings, presenting the ninety-minute sleep-cycle rule as settled when the evidence is mixed. Its value for my paper is as an example of how research reaches students in practice: the recommendations section compares the guide's advice with the findings of Halvorsen and Reyes and Okafor to show where popular guidance keeps pace with the evidence and where it lags.}

\end{document}`,
  },

  {
    id: 84,
    title: "MLA Format Paper",
    description: "MLA 9 paper with the four-line heading, Lastname page-number running header, double spacing, a block quote, an in-text citation and a Works Cited page",
    slug: "mla-paper",
    previewUrl: "/templates/mla-paper.pdf",
    category: "Academic",
    seoTitle: "MLA Format Example & Paper Template (MLA 9) | Free LaTeX",
    seoDescription:
      "MLA format example and free LaTeX template: four-line heading, Lastname page header, title, double-spaced body, block quote and Works Cited page, all MLA 9.",
    code: String.raw`% MLA 9 Paper Format
% ------------------
% A complete essay laid out according to the MLA Handbook, 9th edition:
%   - letter paper, 1-inch margins on all sides
%   - 12-point Times-style text, double spaced throughout, with no extra
%     space between paragraphs and a 0.5-inch first-line indent
%   - running header with your last name and the page number in the top
%     right corner of every page, half an inch from the top
%   - the four-line heading (your name, instructor, course, date) at the
%     top left of the first page, one item per line, double spaced
%   - the title centered on the next line in plain text: no bold, no
%     underline, no quotation marks, no larger font
%   - text left-aligned (not justified) with automatic hyphenation off
%   - block quotations indented 0.5 inch, without quotation marks, with the
%     parenthetical citation after the closing period
%   - a Works Cited page that starts on a new page, title centered, every
%     entry with a 0.5-inch hanging indent
%
% Fill in the \newcommand lines below, write your essay after the title and
% add one \entry{...} per source on the Works Cited page.
%
% MLA does not use a title page unless an instructor asks for one. If yours
% does, uncomment the block marked "Optional title page" after
% \begin{document} and delete the four-line heading.

\documentclass[12pt,letterpaper]{article}

\usepackage[T1]{fontenc}
\usepackage[utf8]{inputenc}
\usepackage[margin=1in,headheight=15pt,headsep=21pt]{geometry}
\usepackage{newtxtext}      % Times-like 12 pt text font (MLA asks for a legible serif such as Times New Roman)
\usepackage{setspace}       % double spacing
\usepackage{fancyhdr}       % running header: Last name + page number
\usepackage[hidelinks]{hyperref}   % also loads url, so URLs in the Works Cited can break after / and .
\urlstyle{same}             % URLs in the body font, not typewriter

% --- Fill these in ---
\newcommand{\studentname}{Jordan Smith}
\newcommand{\lastname}{Smith}          % printed in the running header
\newcommand{\instructor}{Professor Elena Marquez}
\newcommand{\course}{English 102}
\newcommand{\duedate}{19 October 2026}  % MLA date order: day month year
\newcommand{\papertitle}{Reading the City: Memory and Place in Contemporary Fiction}

% --- Page layout ---
\doublespacing
\raggedright               % MLA: do not justify the right margin
\hyphenpenalty=10000       % MLA: turn automatic hyphenation off
\frenchspacing             % single space after periods, as in a word processor
\setlength{\parindent}{0.5in}   % first line of every paragraph (set after \raggedright, which zeroes it)
\setlength{\parskip}{0pt}       % no extra space between paragraphs
\pagestyle{fancy}
\fancyhf{}
\fancyhead[R]{\lastname\ \thepage}
\renewcommand{\headrulewidth}{0pt}

% --- Block quotation: whole quotation indented 0.5 in, no quotation marks ---
% Use for prose longer than four lines or verse longer than three. Put the
% parenthetical citation after the final period, not before it.
\newenvironment{blockquote}
  {\par\setlength{\leftskip}{0.5in}\noindent\ignorespaces}
  {\par}

% --- One works cited entry: flush left, 0.5 in hanging indent ---
\newcommand{\entry}[1]{%
  \par\noindent\hangindent=0.5in\hangafter=1 #1\par}

\begin{document}

% ---- Optional title page (only if your instructor requires one) ----
% MLA itself has no title page. When one is required, the usual layout is:
% course, instructor and date in the upper third, the title in the middle,
% your name near the bottom, everything centered and double spaced. The
% title page carries no header or number. Uncomment these lines and delete
% the four-line heading that follows.
%
% \thispagestyle{empty}
% \begin{center}
%   \vspace*{1.5in}
%   \course\\
%   \instructor\\
%   \duedate
%   \vfill
%   \papertitle
%   \vfill
%   \studentname
%   \vspace*{1.5in}
% \end{center}
% \newpage
% \setcounter{page}{1}      % drop this line if the title page should count as page 1
% ----------------------------------------------------------------------

% Four-line heading: top left of page 1, one item per line, double spaced.
% Each line is its own \noindent paragraph: under \raggedright a \\ ends
% the paragraph, so a plain line break would pick up the 0.5 in indent.
\noindent\studentname\par
\noindent\instructor\par
\noindent\course\par
\noindent\duedate\par

% Title: centered, plain text, title case; \centering adds no extra space
{\centering \papertitle\par}

Novels set in cities have long treated streets, buildings and public squares as more than scenery. In Marisol Alvarez's \textit{The Cartographer's Daughter}, the protagonist returns to a district that has been renamed and rebuilt in her absence, and the narrator observes that she “could read the old city only in the gaps the new one had failed to fill” (Alvarez 47). The remark captures the novel's central claim: memory is not stored in a place so much as reconstructed against it. This essay argues that contemporary urban fiction uses the mismatch between a remembered city and a present one to dramatize how personal history is revised every time it is recalled.

Critics have read this pattern as a response to the pace of redevelopment. Daniel Okafor, surveying novels written in the decades after the war, argues that the genre's maps are unreliable on purpose:
\begin{blockquote}
The novel does not want its reader to find the street. It wants the reader to feel the street slip, to notice that the name on the sign and the name in the mind no longer agree, and to understand that the disagreement is where the story lives. (Okafor 118)
\end{blockquote}
\noindent Okafor's point explains why Alvarez withholds a map from her novel even though her protagonist is a mapmaker by trade. A map would settle the question of where things are; the book is interested in where things were, and in the reader's growing suspicion that the two accounts cannot be reconciled. The city becomes a record of revisions, and reading it is the work of the novel itself.

% ---- Works Cited: new page, centered title, hanging indents, alphabetical ----
\newpage

{\centering Works Cited\par}

\entry{Alvarez, Marisol. \textit{The Cartographer's Daughter}. Harbor Lane Press, 2019.}

\entry{Okafor, Daniel. “Streets without Names: Memory and Mapping in the Postwar Novel.” \textit{Journal of Urban Fiction}, vol. 14, no.\ 2, 2021, pp. 113--31.}

\end{document}`,
  },

  {
    id: 85,
    title: "APA Student Paper",
    description: "APA 7 student paper with the student title page, page numbers top right, Level 1–3 headings, double spacing, biblatex-apa in-text citations and a References page with hanging indent",
    slug: "apa-student-paper",
    previewUrl: "/templates/apa-student-paper.pdf",
    category: "Academic",
    seoTitle: "APA Student Paper Template (APA 7) | Format Example in LaTeX",
    seoDescription:
      "Free APA 7 student paper template in LaTeX (apa7 class): student title page, page numbers, Level 1-3 headings, double spacing, in-text citations and a References page with hanging indent.",
    code: String.raw`% APA 7 Student Paper
% -------------------
% A complete student paper laid out according to the Publication Manual of
% the American Psychological Association, 7th edition, using the apa7 class
% in student mode (stu). The class handles every formatting rule:
%   - student title page: title in bold, then author, affiliation, course,
%     instructor and due date, centred in the upper half of the page
%   - page number in the top right corner of every page (no running head
%     on a student paper)
%   - letter paper, 1-inch margins, 12-point text, double spaced throughout,
%     0.5-inch first-line paragraph indent
%   - the title repeated in bold, centred, as the first line of the body
%   - headings: \section = Level 1 (centred, bold), \subsection = Level 2
%     (flush left, bold), \subsubsection = Level 3 (flush left, bold
%     italic); \paragraph and \subparagraph give the run-in Levels 4 and 5
%   - author-date citations with biblatex-apa: \textcite{} for a narrative
%     citation, \parencite{} for a parenthetical one
%   - a References page on its own sheet, alphabetical, 0.5-inch hanging
%     indent, title centred in bold
%
% The sources live in a small .bib file written out by the filecontents
% block below, so the template is a single file. Replace those entries with
% your own (or delete the block and \addbibresource your real .bib file) and
% compile with latexmk, or pdflatex -> biber -> pdflatex twice, so biber
% builds the reference list.

\documentclass[stu,12pt,floatsintext]{apa7}

\usepackage[american]{babel}
\usepackage{csquotes}
\usepackage{newtxtext}      % Times-like 12 pt text (APA 7 also accepts Computer Modern: delete this line)
\usepackage[style=apa,backend=biber]{biblatex}

% --- Sample sources (replace with your own) ---
\begin{filecontents*}[overwrite]{sample-refs.bib}
@article{halvorsen2023,
  author  = {Halvorsen, Ingrid and Reyes, Tom{\'a}s},
  title   = {Sleep timing and working memory in first-year undergraduates},
  journal = {Journal of Student Learning Research},
  year    = {2023},
  volume  = {14},
  number  = {2},
  pages   = {115--132},
  doi     = {10.0000/jslr.2023.0142},
}
@book{okafor2021,
  author    = {Okafor, Nneka},
  title     = {Rest and recall: How sleep shapes student learning},
  publisher = {Example University Press},
  year      = {2021},
}
@online{src2024,
  author  = {{Sleep Research Collective}},
  title   = {Study habits and sleep: A guide for first-year students},
  date    = {2024-03-08},
  url     = {https://www.example.org/sleep-guide},
}
\end{filecontents*}
\addbibresource{sample-refs.bib}

% --- Title page fields (student mode) ---
\title{Sleep Regularity and Working Memory in First-Year Undergraduates}
\authorsnames{Jordan A. Rivera}
\authorsaffiliations{{Department of Psychology, Example University}}
\course{PSY 240: Cognitive Psychology}
\professor{Dr. Maria Lopez}
\duedate{October 19, 2026}

% ---- Professional (manuscript) paper instead ----
% Change the class option  stu  to  man  and replace the student fields with:
%
% \shorttitle{SLEEP REGULARITY AND WORKING MEMORY}   % running head, caps, max 50 characters
% \authorsnames[1,2]{Jordan A. Rivera, Maria Lopez}
% \authorsaffiliations{{Department of Psychology, Example University},
%                      {School of Education, Second University}}
% \authornote{Correspondence concerning this article should be addressed to
%   Jordan A. Rivera, Department of Psychology, Example University.
%   Email: rivera@example.edu}
% \abstract{One paragraph of up to 250 words.}
% \keywords{sleep, working memory, undergraduates}
%
% and delete \course, \professor and \duedate, which only the student title
% page prints. The headings, citations and References page stay the same.
% --------------------------------------------------

\begin{document}

\maketitle

% The class repeats the title as a centred bold Level 1 heading here; the
% introduction follows it with no "Introduction" heading, as APA requires.
First-year undergraduates report irregular sleep more often than any other group on campus, yet most advice they receive concerns how long to sleep rather than when. \textcite{halvorsen2023} found that students whose bedtimes varied by more than 90 minutes across the week scored lower on a digit-span task than consistent sleepers, even when total sleep time was the same. Earlier work on consolidation suggests why: memory traces are strengthened during specific sleep stages, so shifting bedtime shifts which stages a night contains \parencite{okafor2021}. This paper asks whether sleep regularity, independent of duration, predicts working memory performance in a first-year sample, and whether the popular guidance students actually read reflects that distinction \parencite{src2024}.

\section{Method}

\subsection{Participants}

Forty-eight first-year students (29 women, 19 men; \emph{M} age = 18.4 years) took part in exchange for course credit. All reported normal or corrected-to-normal vision and no diagnosed sleep disorder.

\subsection{Materials}

\subsubsection{Sleep Diary}

Participants logged bedtime and wake time each morning for 14 consecutive days. Regularity was defined as the standard deviation of bedtime across the two weeks, and duration as the mean time in bed.

\subsubsection{Working Memory Task}

Working memory was measured with a computerized digit-span task following the procedure of \textcite{halvorsen2023}. Each participant completed the task on Day 1 and Day 15.

\section{Results}

Bedtime regularity predicted Day 15 digit span after controlling for duration, \emph{b} = $-$0.41, \emph{SE} = 0.13, \emph{p} = .003. Duration alone was not a significant predictor, \emph{p} = .21, which matches the pattern reported by \textcite{halvorsen2023} and the consolidation account summarized by \textcite{okafor2021}.

\section{Discussion}

The results extend earlier findings to a smaller and more homogeneous sample: when students slept mattered more than how long. The guidance most widely circulated to first-year students still leads with duration \parencite{src2024}, so the practical recommendation is to anchor wake time first and let total sleep follow. Limitations include the self-report diary and a single campus; future work should use actigraphy and a larger sample.

% ---- References: new page, centred bold title, hanging indent, alphabetical ----
\printbibliography

\end{document}`,
  },

  {
    id: 86,
    title: "Cornell Notes",
    description: "Printable Cornell note-taking pages with a Topic / Class / Date header, a 2.5 in cue column, a ruled notes column and a summary box, plus a filled example page and a one-line macro per blank sheet",
    slug: "cornell-notes",
    previewUrl: "/templates/cornell-notes.pdf",
    category: "Education",
    seoTitle: "Cornell Notes Template | Free Printable PDF & LaTeX",
    seoDescription:
      "Free Cornell notes template: printable blank pages with a cue column, ruled notes column and summary box, plus a filled example page. LaTeX source and PDF.",
    code: String.raw`% Cornell Notes Template
% ----------------------
% A printable Cornell notes page: a header row (Topic / Class / Date / Page),
% a narrow cue column on the left for questions and keywords, a wide notes
% column on the right with light ruled lines, and a summary box across the
% bottom. The frame is drawn with TikZ on every page, so one macro gives you
% a blank sheet and another gives you a filled one.
%
%   \cornellpage{Topic}{Class}{Date}
%       one blank Cornell page (print as many as you need)
%   \cornellnotes{Topic}{Class}{Date}{Cues}{Notes}{Summary}
%       one page with the cues, notes and summary typed in
%
% Every width and height is a \newlength below: change the cue column,
% the summary box or the rule spacing in one place and every page follows.
% Compiles with pdflatex; only standard TeX Live packages are used.

\documentclass[letterpaper,11pt]{article}

\usepackage[letterpaper,margin=0.5in]{geometry}
\usepackage{tikz}
\usetikzlibrary{calc}
\usepackage{xcolor}
\usepackage{helvet}
\renewcommand{\familydefault}{\sfdefault}
\usepackage{enumitem}
\setlist[itemize]{leftmargin=1.1em, itemsep=2pt, topsep=0pt}

\pagestyle{empty}           % no page numbers in the footer: the header has a Page field
\setlength{\parindent}{0pt}

% --- Layout (edit these) ---------------------------------------------------
\newlength{\cuewidth}       \setlength{\cuewidth}{2.5in}      % cue / questions column
\newlength{\headerheight}   \setlength{\headerheight}{0.6in}  % Topic / Class / Date / Page row
\newlength{\summaryheight}  \setlength{\summaryheight}{2in}   % summary box at the bottom
\newlength{\rulespacing}    \setlength{\rulespacing}{0.3in}   % distance between ruled lines
\newlength{\cellpad}        \setlength{\cellpad}{6pt}         % padding inside each box
\newcommand{\showrules}{1}  % 1 = ruled lines in the notes column, 0 = plain

% The notes column takes whatever is left of the text width (5 in with
% 0.5 in margins); the body height is what remains between header and summary.
\newlength{\noteswidth}
\setlength{\noteswidth}{\textwidth}\addtolength{\noteswidth}{-\cuewidth}
\newlength{\bodyheight}
\setlength{\bodyheight}{\textheight}
\addtolength{\bodyheight}{-\headerheight}\addtolength{\bodyheight}{-\summaryheight}

% --- Colours ---------------------------------------------------------------
\definecolor{framegray}{gray}{0.35}   % box outlines
\definecolor{rulegray}{gray}{0.82}    % ruled lines in the notes column
\definecolor{labelgray}{gray}{0.45}   % small header / column labels
\definecolor{boxfill}{gray}{0.96}     % header and summary background

% --- Internal: draw one page -----------------------------------------------
% #1 topic  #2 class  #3 date  #4 cue text  #5 notes text  #6 summary text
\newcommand{\cornelldraw}[6]{%
  \begin{tikzpicture}[remember picture, overlay, font=\small]
    % Top-left corner of the text area
    \coordinate (tl) at ($(current page.north west)+(0.5in,-0.5in)$);
    \coordinate (hb) at ($(tl)+(0,-\headerheight)$);                  % header bottom-left
    \coordinate (bb) at ($(hb)+(0,-\bodyheight)$);                    % body bottom-left
    \coordinate (br) at ($(bb)+(\textwidth,-\summaryheight)$);        % page bottom-right

    % Shaded header row and summary box
    \fill[boxfill] (tl) rectangle ($(hb)+(\textwidth,0)$);
    \fill[boxfill] (bb) rectangle (br);

    % Header row with four fields
    \foreach \lbl/\val/\x/\w in {Topic/{#1}/0/0.42, Class/{#2}/0.42/0.26, Date/{#3}/0.68/0.2, Page/\thepage/0.88/0.12} {
      \node[anchor=north west, inner sep=\cellpad, text width=\w*\textwidth-2*\cellpad,
            font=\footnotesize\bfseries, text=labelgray]
        at ($(tl)+(\x*\textwidth,0)$) {\MakeUppercase{\lbl}\\[2pt]\normalfont\normalsize\color{black}\val};
    }
    \foreach \x in {0.42,0.68,0.88} {
      \draw[framegray, thin] ($(tl)+(\x*\textwidth,0)$) -- ($(hb)+(\x*\textwidth,0)$);
    }

    % Ruled lines in the notes column
    \ifnum\showrules=1
      \pgfmathtruncatemacro{\numrules}{\bodyheight/\rulespacing - 1}
      \foreach \i in {1,...,\numrules} {
        \draw[rulegray, thin] ($(hb)+(\cuewidth,-\i*\rulespacing)$) -- ++(\noteswidth,0);
      }
    \fi

    % Column labels
    \node[anchor=north west, inner sep=\cellpad, font=\scriptsize\bfseries, text=labelgray]
      at (hb) {CUES / QUESTIONS};
    \node[anchor=north west, inner sep=\cellpad, font=\scriptsize\bfseries, text=labelgray]
      at ($(hb)+(\cuewidth,0)$) {NOTES};
    \node[anchor=north west, inner sep=\cellpad, font=\scriptsize\bfseries, text=labelgray]
      at (bb) {SUMMARY};

    % Contents (empty on a blank page)
    \node[anchor=north west, inner sep=\cellpad, text width=\cuewidth-2*\cellpad]
      at ($(hb)+(0,-14pt)$) {#4};
    % (typed notes get a white background so they sit cleanly over the rules)
    \if\relax\detokenize{#5}\relax\else
      \node[anchor=north west, inner sep=\cellpad, text width=\noteswidth-2*\cellpad, fill=white]
        at ($(hb)+(\cuewidth,-14pt)$) {#5};
    \fi
    \node[anchor=north west, inner sep=\cellpad, text width=\textwidth-2*\cellpad]
      at ($(bb)+(0,-14pt)$) {#6};

    % Frame: outer box, header line, column divider, summary line
    \draw[framegray, thick] (tl) rectangle (br);
    \draw[framegray, thick] (hb) -- ++(\textwidth,0);
    \draw[framegray, thick] (hb) ++(\cuewidth,0) -- ++(0,-\bodyheight);
    \draw[framegray, thick] (bb) -- ++(\textwidth,0);
  \end{tikzpicture}%
  \mbox{}\newpage
}

% Public macros
\newcommand{\cornellpage}[3]{\cornelldraw{#1}{#2}{#3}{}{}{}}
\newcommand{\cornellnotes}[6]{\cornelldraw{#1}{#2}{#3}{#4}{#5}{#6}}

\begin{document}

% ---- Example page: how a finished Cornell notes page looks ----------------
\cornellnotes{The Cornell note-taking method}{Study Skills 101}{Oct 20, 2026}
{% Cues / questions (written after class)
  \textbf{What are the five R's?}\\[6pt]
  Why keep cues separate from notes?\\[6pt]
  How wide is the cue column?\\[6pt]
  When is the summary written?\\[6pt]
  How do I review with this page?
}
{% Notes (written during class)
  \textbf{Origin.} Walter Pauk, Cornell University, 1950s; published in \emph{How to Study in College}.
  \begin{itemize}
    \item Page split into three areas: cue column (left), notes (right), summary (bottom)
    \item Notes column: record main ideas, telegraphic sentences, abbreviations, skip lines between topics
    \item Cue column: filled in \emph{after} class with questions and keywords that the notes answer
    \item Summary: one or two sentences in your own words, written within 24 hours
  \end{itemize}
  \textbf{The five R's}
  \begin{itemize}
    \item Record -- capture facts and ideas in the notes column
    \item Reduce -- condense to cues and questions
    \item Recite -- cover the notes, answer the cues aloud
    \item Reflect -- connect to what you already know
    \item Review -- spend ten minutes a week on old pages
  \end{itemize}
  \textbf{Review routine.} Fold or cover the notes column, read each cue, answer from memory, then check. Repeat weekly before the exam.
}
{% Summary
  The Cornell method divides each page into cues, notes and a summary so that taking notes and reviewing them become the same activity. Record during class, reduce to questions afterwards, and recite from the cue column to test yourself.
}

% ---- Blank pages: print as many as you need --------------------------------
\cornellpage{}{}{}
\cornellpage{}{}{}
\cornellpage{}{}{}

\end{document}`,
  },

];
