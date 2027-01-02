document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. SCROLL REVEAL (INTERSECTION OBSERVER)
       ========================================================================== */
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    /* ==========================================================================
       2. HEADER SCROLL EFFECT
       ========================================================================== */
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /* ==========================================================================
       3. MOBILE NAVIGATION MENU TOGGLE
       ========================================================================== */
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    const links = document.querySelectorAll('.nav-link');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = menuToggle.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.className = 'bi bi-x';
        } else {
            icon.className = 'bi bi-list';
        }
    });

    links.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                menuToggle.querySelector('i').className = 'bi bi-list';
            }
        });
    });

    /* ==========================================================================
       4. DYNAMIC TYPING EFFECT
       ========================================================================== */
    const roles = ["Power BI Development", "SQL Development", "DAX & Data Modeling", "Microsoft Fabric", "Data Engineering"];
    const rolesText = document.getElementById('roles-text');
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
        if (!rolesText) return;
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            rolesText.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            rolesText.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        if (!isDeleting && charIndex === currentRole.length) {
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500;
        }

        setTimeout(typeEffect, typingSpeed);
    }

    typeEffect();

    /* ==========================================================================
       5. PROJECT DETAILS MODAL & CAROUSEL SYSTEM
       ========================================================================== */
    // Each project has a short summary (desc) and sections. A section has a title and either
    // text, steps (numbered) or list (bullets). "diagram" is shown large at the top.
    const projectsData = [
        {
            badge: "Data Engineering & Machine Learning",
            toolIcon: '<i class="bi bi-shield-lock-fill" style="font-size: 24px; color: var(--color-primary);"></i>',
            title: "Real-Time Transaction Fraud & Anomaly Detection Platform",
            domain: "Payments & Fraud Detection",
            desc: "A payment fraud system built on Databricks. Every payment gets a score from 0 to 100 and one of three decisions: allow, review or block. It is a personal project, and all payments are simulated.",
            sections: [
                {
                    title: "The problem",
                    text: "Fraud often shows up as a pattern: many payments in a few minutes, an amount far above normal, or a purchase from another country. A nightly report finds it too late. The shop needs an answer while the customer is waiting, and the bank needs a record of why each decision was made."
                },
                {
                    title: "How it works",
                    steps: [
                        "A payment is made on a web page.",
                        "<strong>Instant decision, in about 2 seconds:</strong> one SQL query checks seven fraud rules and the customer's recent payments, and an online model adds the chance of fraud.",
                        "The payment is also saved as a file, which starts a Databricks job by itself.",
                        "The job keeps the raw payment (bronze), cleans it and sets broken ones aside (silver), and scores it again.",
                        "<strong>Recorded decision, in about 2 minutes:</strong> the decision is saved with its score and reasons (gold)."
                    ]
                },
                {
                    title: "What I built",
                    list: [
                        "Three data streams with Auto Loader and Structured Streaming: raw payments, clean payments and scores.",
                        "A score made of seven rules (30%) and a machine learning model (70%). If the model is not available, the rules decide alone.",
                        "Checks on how fast a customer pays, over the last 5, 10 and 30 minutes.",
                        "22 checks on every run, which compare each layer with the one before it.",
                        "A Genie chat that answers questions about the results in plain English."
                    ]
                },
                {
                    title: "Test results",
                    list: [
                        "<strong>1,240 of 1,246</strong> simulated frauds were blocked. Of 48,754 normal payments, 32 were blocked by mistake.",
                        "On real, public card payments, which are much harder, the same training method found 63 of 75 frauds with 90 false alarms.",
                        "The instant and the recorded decision were the same for all 22 test payments.",
                        "All 14 recovery tests passed, such as deleting a table and building it again."
                    ]
                }
            ],
            live: "https://github.com/pavankumarM1998/Real-Time-Transaction-Fraud-Anomaly-Detection-Platform_Databricks/blob/main/Fraud_Detection_Step_by_Step_Guide.pdf",
            liveLabel: "Step-by-Step Guide (PDF)",
            github: "https://github.com/pavankumarM1998/Real-Time-Transaction-Fraud-Anomaly-Detection-Platform_Databricks",
            linkedin: "",
            tech: ["Databricks", "PySpark", "Spark SQL", "Structured Streaming", "Auto Loader", "Delta Lake", "Unity Catalog", "MLflow", "Model Serving", "scikit-learn", "Asset Bundles", "Genie", "FastAPI"],
            diagram: { url: "fraud_detection_architecture.webp", caption: "How a payment becomes a decision, and how the model is trained" },
            screenshots: [
                { url: "fraud_decision.webp", caption: "A test with eight quick payments: the first ones are allowed, then the score rises and the last two are blocked" },
                { url: "fraud_web_page.webp", caption: "The web page that sends test payments" }
            ],
            youtube: "",
            powerbi: ""
        },
        {
            badge: "Data Engineering",
            toolIcon: '<i class="bi bi-person-lines-fill" style="font-size: 24px; color: var(--color-primary);"></i>',
            title: "Customer 360 CDC Platform",
            domain: "Customer Data",
            desc: "A Databricks project that keeps customer data up to date without loading everything again. It finds what is new or changed, updates only that, and keeps every earlier version of a customer. The data is made up for this project.",
            sections: [
                {
                    title: "The problem",
                    text: "Customer data changes every day. Loading all of it again is slow and costly, and overwriting it loses the history, such as when a customer became a premium customer. The method that solves this is called change data capture (CDC)."
                },
                {
                    title: "How it works",
                    steps: [
                        "CSV files arrive for eight kinds of data: customers, addresses, subscriptions, products, orders, order items, payments and support tickets.",
                        "The files are checked and saved as they are (bronze).",
                        "Each record is compared with the clean data and marked as new, changed or unchanged.",
                        "Only new and changed records are written to the clean tables (silver) with a Delta MERGE.",
                        "Tables for analysis are built (gold), and a changed customer gets a new version while the old one is kept."
                    ]
                },
                {
                    title: "What I built",
                    list: [
                        "15 notebooks, and separate jobs for the first load, later changes and maintenance.",
                        "Watermarks that remember how far the last load went. They only move when every step has succeeded.",
                        "Customer history (SCD type 2) with a start date, an end date and a mark on the current version.",
                        "Checks between the layers. Invalid rows go to a quarantine table.",
                        "A recovery notebook that shows what failed and prepares the command to restore a table."
                    ]
                },
                {
                    title: "Good to know",
                    text: "The repository includes sample data and a deployment guide, so the whole project can be run again in another Databricks workspace."
                }
            ],
            github: "https://github.com/pavankumarM1998/Customer-360-CDC-Platform_Databricks",
            linkedin: "",
            tech: ["Databricks", "PySpark", "SQL", "Delta Lake", "Unity Catalog", "Change Data Capture", "SCD Type 2", "Asset Bundles", "GitHub Actions"],
            diagram: { url: "customer_360_architecture.webp", caption: "From CSV files to clean tables with customer history" },
            screenshots: [],
            youtube: "",
            powerbi: ""
        },
        {
            badge: "Data Engineering & Power BI",
            toolIcon: '<i class="bi bi-car-front-fill" style="font-size: 24px; color: var(--color-primary);"></i>',
            title: "Veyro: Real-Time Ride Analytics on Databricks",
            domain: "Ride Hailing",
            desc: "A data pipeline for a made-up ride-hailing company. Someone books a ride in a web app, and about two minutes later the booking is cleaned, checked and in the tables behind a Power BI report and an AI chat. All ride data is simulated.",
            sections: [
                {
                    title: "The problem",
                    text: "A ride company needs new bookings in its reports quickly. But a booking can arrive twice or damaged, and a wrong total is worse than a late one. So the data has to be fast and proven correct."
                },
                {
                    title: "How it works",
                    steps: [
                        "A booking in the web app is saved as a file in Databricks.",
                        "The new file starts a Databricks job by itself.",
                        "Bronze stores the raw bookings next to 2,000 past rides.",
                        "Silver cleans them, counts repeated rides once and sets unreadable ones aside.",
                        "Gold arranges the data for reports: one table of rides, linked to passengers, drivers, vehicles, payments, bookings and cities.",
                        "24 checks compare the layers, and the job fails if anything does not match."
                    ]
                },
                {
                    title: "What I built",
                    list: [
                        "The booking web app and the complete pipeline, from the first file to the report.",
                        "One set of tables for live bookings and past rides.",
                        "A history of city changes (SCD type 2): a renamed city gets a new row, and the old one is kept.",
                        "Notebooks that can be run again at any time without counting a ride twice.",
                        "A Genie chat that answers questions in plain English and shows its SQL. It was right on all 20 benchmark questions in the latest run.",
                        "A four-page Power BI report on rides, bookings, drivers and passengers."
                    ]
                },
                {
                    title: "Test results",
                    list: [
                        "Two bookings from the web app were in the reporting tables after <strong>2 minutes 12 seconds</strong>.",
                        "One deleted ride was caught by five checks.",
                        "Moving $10 from one ride to another keeps the total equal, and it was still caught."
                    ]
                },
                {
                    title: "Good to know",
                    text: "The Power BI report on this page is a published copy, so it shows the data of its last refresh."
                }
            ],
            live: "https://github.com/pavankumarM1998/Veyro-Databricks-project/blob/main/Veyro_Step_by_Step_Guide.pdf",
            liveLabel: "Step-by-Step Guide (PDF)",
            github: "https://github.com/pavankumarM1998/Veyro-Databricks-project",
            linkedin: "",
            tech: ["Databricks", "PySpark", "Spark SQL", "Auto Loader", "Delta Lake", "Unity Catalog", "Asset Bundles", "Genie", "FastAPI", "Power BI", "DAX"],
            diagram: { url: "veyro_data_engineering.webp", caption: "The data engineering pipeline, from a booking to the report and the chat" },
            screenshots: [
                { url: "veyro_web_app.webp", caption: "The web app where a ride is booked" }
            ],
            youtube: "",
            powerbi: "https://app.powerbi.com/view?r=eyJrIjoiYmY2MmVmNGEtNDY0NC00MWQxLWJkOTctYzY5MzhjNTJhNTBlIiwidCI6ImM2ZTU0OWIzLTVmNDUtNDAzMi1hYWU5LWQ0MjQ0ZGM1YjJjNCJ9"
        },
        {
            badge: "Azure Data Engineering",
            toolIcon: '<i class="bi bi-cloud" style="font-size: 24px; color: var(--color-primary);"></i>',
            title: "Advanced ADF Data Pipelines",
            domain: "Cloud Data Integration",
            desc: "Six practice pipelines in Azure Data Factory. Each one solves a common problem of bringing data into a data lake, such as loading only new rows, sorting files or reading a web API.",
            sections: [
                {
                    title: "The problem",
                    text: "Copying all data every time is slow, and a separate pipeline for every table and file is hard to look after. These pipelines decide what to do while they run, so one pipeline can serve many files."
                },
                {
                    title: "The six pipelines",
                    list: [
                        "<strong>Incremental load:</strong> copies only the rows that are newer than the last run from Azure SQL, and then saves the new time.",
                        "<strong>File router:</strong> looks at each file name and copies the file to the right folder: customers, drivers or trips.",
                        "<strong>Dynamic mapping:</strong> loads three files with different columns, and picks the right column mapping for each.",
                        "<strong>Data flow:</strong> joins first and last names, renames columns and saves the result as a Delta table.",
                        "<strong>Web API:</strong> asks an API how many records there are, and reads them 20 at a time into one file.",
                        "<strong>Parent pipeline:</strong> runs the incremental load, and sends an alert if it fails."
                    ]
                },
                {
                    title: "What it shows",
                    list: [
                        "Watermarks, parameters and expressions in Data Factory.",
                        "Loops and conditions: Get Metadata, ForEach, Switch and If.",
                        "Error alerts through a Logic App, with the pipeline name and run ID."
                    ]
                },
                {
                    title: "Good to know",
                    text: "This is a practice project on sample data. The web API is PokeAPI, a free public one."
                }
            ],
            github: "https://github.com/pavankumarM1998/ADF-Project",
            linkedin: "",
            tech: ["Azure Data Factory", "Azure SQL", "ADLS Gen2", "Mapping Data Flows", "Delta Lake", "REST API", "Logic Apps"],
            diagram: { url: "adf_pipeline_architecture.webp", caption: "Where each pipeline reads from, what it does and where the data goes" },
            screenshots: [],
            youtube: "",
            powerbi: ""
        },
        {
            badge: "Power BI Project",
            toolIcon: '<img src="https://files.codebasics.io/v3/images-webp/tools/pow-b.png" alt="Power BI Icon" />',
            title: "Business Insights 360 Dashboard",
            domain: "Finance, Sales, Marketing & Supply Chain",
            desc: "One Power BI report for finance, sales, marketing, supply chain and leadership. It replaces scattered Excel files at AtliQ Hardwares, a sample company that sells computer hardware.",
            sections: [
                {
                    title: "The problem",
                    text: "Each team worked with its own Excel files. The numbers did not match, the monthly reports took days, and poor forecasts led to too much or too little stock."
                },
                {
                    title: "What each page answers",
                    list: [
                        "<strong>Finance:</strong> what is the profit and loss for any customer, product or country?",
                        "<strong>Sales:</strong> which customers bring the most sales and margin?",
                        "<strong>Marketing:</strong> which products and segments do well, and where?",
                        "<strong>Supply chain:</strong> how good was the forecast, and which products are at risk of too much or too little stock?",
                        "<strong>Executive:</strong> how is the business doing overall, on one page?"
                    ]
                },
                {
                    title: "What I built",
                    list: [
                        "Data from MySQL and Excel, cleaned in Power Query.",
                        "A star schema with more than 10 tables for sales, forecasts, costs and targets.",
                        "DAX measures for net sales, margins, forecast accuracy and targets, used by every page.",
                        "A start page and buttons that lead each team to its own view."
                    ]
                },
                {
                    title: "Result",
                    text: "All five views use the same numbers. Tuning with DAX Studio cut the memory that the report needs by <strong>30%</strong>."
                }
            ],
            github: "https://github.com/pavankumarM1998/Business-Insights-360-Dashboard-for-Finance-Sales-Marketing-and-Supply-Chain",
            linkedin: "",
            tech: ["Power BI", "Power Query", "DAX", "DAX Studio", "MySQL", "Excel", "Star Schema"],
            screenshots: [
                { url: "https://images.codebasics.io/filters:format(webp)/fit-in/650x650/uploads/learner-portfolio/projects/screenshot/579515/68b4025a1b813/69069e9b05.png", caption: "The start page, with a view for each team" },
                { url: "https://images.codebasics.io/filters:format(webp)/fit-in/650x650/uploads/learner-portfolio/projects/screenshot/579515/68b4025a3238a/60c9fc169e.png", caption: "The data model, with more than 10 linked tables" }
            ],
            youtube: "https://www.youtube.com/embed/fCODzCKFaA4",
            powerbi: "https://app.powerbi.com/view?r=eyJrIjoiMjY1ODE4MjQtNGQyNS00ZGI4LWIyMjctNGE2MjAxMjUyZDYyIiwidCI6ImM2ZTU0OWIzLTVmNDUtNDAzMi1hYWU5LWQ0MjQ0ZGM1YjJjNCJ9"
        },
        {
            badge: "Power BI Project",
            toolIcon: '<img src="https://files.codebasics.io/v3/images-webp/tools/pow-b.png" alt="Power BI Icon" />',
            title: "Travel & Hotel Insights",
            domain: "Travel & Hotels",
            desc: "A Power BI report on flight and hotel bookings. It shows where the money comes from, which routes and hotels are popular, and who the customers are, for any year from 2019 to 2023.",
            sections: [
                {
                    title: "The problem",
                    text: "A travel company sells flights and hotel stays through several agencies. To plan prices and offers, it needs to see both together: what sells, in which month, and to whom."
                },
                {
                    title: "What each page shows",
                    list: [
                        "<strong>Executive summary:</strong> revenue, flights, hotel bookings and trips, by month, agency and city.",
                        "<strong>Flights:</strong> revenue by route, and the lowest, average and highest ticket price.",
                        "<strong>Hotels:</strong> revenue and nights by hotel and city.",
                        "<strong>Customers:</strong> bookings and spending by age, gender and company."
                    ]
                },
                {
                    title: "What the 2021 data says",
                    list: [
                        "Trips brought in <strong>$78M</strong>. Flights made $72M of it and hotels $6M.",
                        "There were 38,000 flights and 11,000 hotel bookings by 1,340 customers.",
                        "One company, 4You, spent $30.1M, more than any other."
                    ]
                },
                {
                    title: "Good to know",
                    text: "A personal project on sample data. Every chart can be filtered, and the year buttons change the whole page."
                }
            ],
            github: "https://github.com/pavankumarM1998/Travel-Hotel-Booking-Insights-Dashboard",
            linkedin: "https://www.linkedin.com/posts/m-pavan-kumar-235878168_powerbi-datavisualization-businessintelligence-activity-7378073514903293952-_rpp",
            tech: ["SQL", "Excel", "Python", "Pandas", "Power BI", "DAX", "Data Analysis"],
            screenshots: [
                { url: "https://images.codebasics.io/filters:format(webp)/fit-in/650x650/uploads/learner-portfolio/projects/screenshot/579515/68dd4b7236ab1/5d71db93f2.png", caption: "Executive summary for 2021: revenue, flights, hotels and trips" },
                { url: "https://images.codebasics.io/filters:format(webp)/fit-in/650x650/uploads/learner-portfolio/projects/screenshot/579515/68dd4b723f84d/bd5f7d52b3.png", caption: "Flight details: routes, prices and monthly revenue" }
            ],
            youtube: "",
            powerbi: "https://app.powerbi.com/view?r=eyJrIjoiZGNiYzgwNGItMTAzZC00MjMwLTgyMjctYTQzMWU1YTBlNWEzIiwidCI6ImM2ZTU0OWIzLTVmNDUtNDAzMi1hYWU5LWQ0MjQ0ZGM1YjJjNCJ9"
        },
        {
            badge: "Power BI Project",
            toolIcon: '<img src="https://files.codebasics.io/v3/images-webp/tools/pow-b.png" alt="Power BI Icon" />',
            title: "Snitch Clothing Sales Overview",
            domain: "Clothing & Retail",
            desc: "A Power BI report on clothing sales. It turns an uncleaned file of 2,500 orders into clear answers about revenue, profit and best sellers, by month, city and product.",
            sections: [
                {
                    title: "The problem",
                    text: "The sales file has empty cells and dates in different formats, so totals taken straight from it are wrong. The data has to be cleaned before anyone can see what sells and what makes a profit."
                },
                {
                    title: "What each page shows",
                    list: [
                        "<strong>Sales overview:</strong> revenue, profit and units sold, by month, city and customer type.",
                        "<strong>Revenue and profit:</strong> how discounts and categories change the profit, with a switch between monthly and yearly growth.",
                        "<strong>Region and product:</strong> the best product and region, and every product with its margin and average discount."
                    ]
                },
                {
                    title: "What the 2024 data says",
                    list: [
                        "Revenue was <strong>₹2.93M</strong> and profit ₹2.34M, from 1,098 units.",
                        "Most of the revenue came between August and December.",
                        "Caps sold the most units, and accessories brought in the most revenue."
                    ]
                },
                {
                    title: "Good to know",
                    text: "A personal practice project on a sample sales file, which is in the repository."
                }
            ],
            github: "https://github.com/pavankumarM1998/Snitch-",
            linkedin: "https://www.linkedin.com/posts/m-pavan-kumar-235878168_powerbi-dataanalytics-businessintelligence-activity-7372831374585589761-C61-",
            tech: ["Power BI", "Power Query", "DAX", "Data Modeling", "Data Cleaning", "Report Design"],
            screenshots: [
                { url: "https://images.codebasics.io/filters:format(webp)/fit-in/650x650/uploads/learner-portfolio/projects/screenshot/579515/68d0ad22968ec/d311716626.png", caption: "Sales overview for 2024: revenue, profit and units by month and city" },
                { url: "https://images.codebasics.io/filters:format(webp)/fit-in/650x650/uploads/learner-portfolio/projects/screenshot/579515/68d0ad22a1d25/1f32c36e8b.png", caption: "Revenue and profit: the effect of discounts, and growth by category" }
            ],
            youtube: "https://www.youtube.com/embed/jvnoa2tez3Y",
            powerbi: "https://app.powerbi.com/reportEmbed?reportId=d450661b-4284-437e-99ef-e999c80104f2"
        },
        {
            badge: "Power BI Project",
            toolIcon: '<img src="https://files.codebasics.io/v3/images-webp/tools/pow-b.png" alt="Power BI Icon" />',
            title: "T20 World Cup 2024 Analysis",
            domain: "Cricket Analytics",
            desc: "A Power BI report on the Men's T20 World Cup 2024. It finds the players who fit five roles in a team, with clear conditions for each role instead of opinions.",
            sections: [
                {
                    title: "The problem",
                    text: "Total runs or wickets do not show which player suits which job. An opener has to score fast, an anchor has to stay in, and a finisher comes in late. Each role needs its own numbers."
                },
                {
                    title: "How a player gets a role",
                    list: [
                        "<strong>Power hitter:</strong> opens the batting, average above 30, strike rate above 150, and more than half of the runs from boundaries.",
                        "<strong>Anchor:</strong> more than 80 balls faced, average above 35 and strike rate above 135.",
                        "<strong>Finisher:</strong> bats at number 5 or later, average above 25 and strike rate above 130.",
                        "<strong>All-rounder:</strong> average above 15, strike rate above 135, and a wicket in fewer than 20 balls.",
                        "<strong>Fast bowler:</strong> more than 10 wickets, average below 20 and fewer than 7 runs per over."
                    ]
                },
                {
                    title: "What the report shows",
                    list: [
                        "The squads of all 20 teams.",
                        "A page for each role. Point at a player to see every match.",
                        "The best performers, with the points table and tournament totals."
                    ]
                },
                {
                    title: "Example",
                    text: "Four players meet the conditions for a power hitter: Rohit Sharma, Travis Head, Jos Buttler and Phil Salt."
                }
            ],
            github: "https://github.com/pavankumarM1998/Men-s-T20-WC-2024",
            linkedin: "https://www.linkedin.com/posts/m-pavan-kumar-235878168_t20worldcup2024-cricketinsights-sportsdata-activity-7251056425664192513-DR2D",
            tech: ["Power BI", "Power Query", "Data Modeling", "DAX", "Sports Analytics"],
            screenshots: [
                { url: "https://images.codebasics.io/filters:format(webp)/fit-in/650x650/uploads/learner-portfolio/projects/screenshot/579515/68b59b0ce8da0/ffec98c405.png", caption: "Power hitters, with the details that appear when you point at a player" },
                { url: "https://images.codebasics.io/filters:format(webp)/fit-in/650x650/uploads/learner-portfolio/projects/screenshot/579515/68b59b0d1030b/a74e64ea28.png", caption: "Best performers, tournament totals and the points table" }
            ],
            youtube: "https://www.youtube.com/embed/UAhjld_kEdk",
            powerbi: "https://app.powerbi.com/view?r=eyJrIjoiNWViMDY2MTYtMDE4Yy00OWQ4LWJiNGMtMzkyY2I1NDkwNzM3IiwidCI6ImM2ZTU0OWIzLTVmNDUtNDAzMi1hYWU5LWQ0MjQ0ZGM1YjJjNCJ9"
        },
        {
            badge: "Excel Project",
            toolIcon: '<img src="https://files.codebasics.io/v3/images-webp/tools/exl-b.png" alt="Excel Icon" />',
            title: "Sales Analytics (FMCG)",
            domain: "Sales",
            desc: "Two Excel reports for a sales team. One compares every customer over three years, and the other compares every country with its sales target. The data is from AtliQ Hardwares, a sample company.",
            sections: [
                {
                    title: "The problem",
                    text: "Before a sales team agrees on discounts or enters a new market, it needs to know which customers are growing and which countries miss their target. That is hard to see in raw sales data."
                },
                {
                    title: "The two reports",
                    list: [
                        "<strong>Customer performance:</strong> net sales of each customer for 2019, 2020 and 2021, with the growth from 2020 to 2021.",
                        "<strong>Market performance against target:</strong> net sales of each country, and how far 2021 was above or below its target."
                    ]
                },
                {
                    title: "What I built",
                    list: [
                        "Data cleaned and loaded with Power Query.",
                        "Pivot tables with filters for region, market and division.",
                        "DAX measures for growth and for the distance to the target.",
                        "Colors that make strong customers and missed targets easy to spot."
                    ]
                },
                {
                    title: "What the data says",
                    list: [
                        "Net sales grew from ₹87.5M in 2019 to <strong>₹598.9M</strong> in 2021.",
                        "Even so, 2021 ended ₹54.9M (9.2%) below the target."
                    ]
                }
            ],
            github: "https://github.com/pavankumarM1998/Sales-Analytics-FMCG-",
            linkedin: "",
            tech: ["Excel", "Power Query", "Pivot Tables", "DAX", "Conditional Formatting", "Sales Reporting"],
            screenshots: [
                { url: "https://images.codebasics.io/filters:format(webp)/fit-in/650x650/uploads/learner-portfolio/projects/screenshot/579515/68b3dfb7533a6/6bbd1e8fe4.png", caption: "Customer performance: net sales for each year, and the growth" },
                { url: "https://images.codebasics.io/filters:format(webp)/fit-in/650x650/uploads/learner-portfolio/projects/screenshot/579515/68b3dfb765227/fbdbde466f.png", caption: "Market performance: each country against its 2021 target" }
            ],
            youtube: "",
            powerbi: ""
        },
        {
            badge: "Web App",
            toolIcon: '<i class="bi bi-people-fill" style="font-size: 24px; color: var(--color-primary);"></i>',
            title: "PitchXI: IPL Squad Builder",
            domain: "Cricket & Fan Apps",
            desc: "A web app where cricket fans build an IPL playing XI and share it. Squads, fixtures, results and the points table update by themselves during the season.",
            sections: [
                {
                    title: "The problem",
                    text: "Squads and results change all season, so a fan site is soon out of date. Updating it by hand every day is not practical."
                },
                {
                    title: "What you can do",
                    list: [
                        "Pick a team and put players into the XI by tap, click or drag, with an impact player, a captain and at most four overseas players.",
                        "Share the team as a picture or as text.",
                        "Build a fantasy XI from both sides of a match, and vote for the winner.",
                        "See player cards, prices, squad changes, fixtures and the points table.",
                        "Sign in with Google, email or as a guest to save squads."
                    ]
                },
                {
                    title: "How the data stays current",
                    steps: [
                        "A Python job on GitHub Actions runs three times a day.",
                        "It reads public Wikipedia pages for squads, fixtures and results.",
                        "It updates the Firebase database that the site reads. If a page is missing or incomplete, the stored data stays as it was."
                    ]
                },
                {
                    title: "Good to know",
                    text: "This is a fan project. It is not connected with the IPL, the BCCI or any team."
                }
            ],
            live: "https://pitchxi.web.app",
            liveLabel: "Open PitchXI",
            github: "https://github.com/pavankumarM1998/IPL-Selection-Application",
            linkedin: "",
            tech: ["JavaScript", "HTML5", "CSS3", "Firebase Hosting", "Firebase Authentication", "Realtime Database", "Python", "GitHub Actions"],
            screenshots: [
                { url: "pitchxi_home.png", caption: "The teams page for IPL 2027, with badges drawn for this site" }
            ],
            youtube: "",
            powerbi: ""
        },
        {
            badge: "Mobile & Web App",
            toolIcon: '<i class="bi bi-egg-fried" style="font-size: 24px; color: var(--color-primary);"></i>',
            title: "CookGenie: Indian Kitchen App",
            domain: "Food & Home",
            desc: "A kitchen app for Indian homes. It knows what is in the kitchen, suggests what to cook before food goes bad, plans the week and lists only what needs buying.",
            sections: [
                {
                    title: "The problem",
                    text: "Deciding what to cook every day is tiring, and food that nobody remembers goes to waste. Most recipe apps know little about regional Indian cooking."
                },
                {
                    title: "What it does",
                    list: [
                        "Offers 556 dishes from 17 regions of India, each with a photo and step-by-step cooking.",
                        "Plans the week from the food at home, the diet, allergies and festivals.",
                        "Makes a shopping list with only what the plan needs and the kitchen does not have.",
                        "Adds food by typing, by voice or by scanning a barcode.",
                        "Speaks English, Telugu, Hindi, Tamil and Kannada."
                    ]
                },
                {
                    title: "How the assistant works",
                    list: [
                        "Common cooking questions are answered inside the app, without internet.",
                        "For a new recipe or a photo of the fridge, a small Cloudflare server asks an AI model."
                    ]
                },
                {
                    title: "Good to know",
                    text: "It runs on Android and on the web from one Flutter codebase. It works offline and needs no account."
                }
            ],
            live: "https://cookgenie.pages.dev",
            liveLabel: "Open CookGenie",
            github: "https://github.com/pavankumarM1998/CookGenie-Smartkichen",
            linkedin: "",
            tech: ["Flutter", "Dart", "Firebase Authentication", "Cloudflare Pages", "Cloudflare D1", "Workers AI"],
            screenshots: [
                { url: "cookgenie_screens.jpg", caption: "Kitchen, Cook, regions and a recipe in the app" }
            ],
            youtube: "",
            powerbi: ""
        },
        {
            badge: "Android App",
            toolIcon: '<i class="bi bi-flower1" style="font-size: 24px; color: var(--color-primary);"></i>',
            title: "FarmConnect AI",
            domain: "Agriculture",
            desc: "A free Android app that brings farmers, crop buyers and transporters in India together. Farmers can check market prices, get crop advice, sell their crops and arrange transport in one place.",
            sections: [
                {
                    title: "The problem",
                    text: "A farmer usually checks prices, looks for a buyer and arranges transport through different people. That takes time, and the farmer often does not know the going price."
                },
                {
                    title: "For farmers",
                    list: [
                        "Mandi (market) prices by crop and place, from the government site data.gov.in.",
                        "Crop suggestions for the area and season.",
                        "An AI chat for questions about crops, also with a photo.",
                        "Crops for sale, bids from buyers, and farm records."
                    ]
                },
                {
                    title: "For buyers and transporters",
                    list: [
                        "Buyers search for crops, place bids and compare transport rates.",
                        "Transporters see loads, send a rate, and update pickup and delivery."
                    ]
                },
                {
                    title: "Good to know",
                    text: "This is a test version without ads. It works in English, Telugu, Hindi, Tamil and Kannada, though some text is still in English. The source code is not public."
                }
            ],
            live: "https://github.com/pavankumarM1998/farmconnect-ai-download",
            liveLabel: "Get the Android App",
            github: "",
            linkedin: "",
            tech: ["Android", "Kotlin", "Jetpack Compose", "Room", "Firebase", "Cloudflare Workers", "Generative AI"],
            screenshots: [
                { url: "farmconnect_overview.png", caption: "What farmers, buyers and transporters can do in the app" }
            ],
            youtube: "",
            powerbi: ""
        }
    ];

    /* ==========================================================================
       6. CERTIFICATIONS DATA & MODAL SYSTEM (MICROSOFT & CODEBASICS VERIFIED)
       ========================================================================== */
    const certificationsData = [
        {
            badge: "Microsoft Certified",
            issuer: "Microsoft Official Credential",
            title: "Microsoft Certified: Fabric Data Engineer Associate",
            status: "Verified Credential",
            certId: "DP-700",
            certUrl: "https://learn.microsoft.com/credentials/certifications/fabric-data-engineer-associate/",
            desc: "Demonstrates expertise in designing, creating, and managing enterprise analytics solutions using Microsoft Fabric, OneLake, Data Factory pipelines, and PySpark.",
            details: "Validates end-to-end data platform architecture in Microsoft Fabric. Demonstrates proficiency in ingesting and transforming data with Fabric Data Factory & Spark notebooks, configuring OneLake delta tables, building DirectLake semantic models in Power BI, and establishing Medallion architecture (Bronze, Silver, Gold).",
            skills: ["Microsoft Fabric", "OneLake", "Delta Lake", "Fabric Data Factory", "PySpark", "DirectLake", "Dataflows Gen2"],
            previewImg: "fabric_certified_badge.png"
        },
        {
            badge: "Codebasics Certified",
            issuer: "Codebasics Platform",
            title: "Get Job Ready: Power BI Data Analytics for All Levels 3.0",
            status: "Verified Credential",
            certId: "CB-49-579515",
            certUrl: "https://codebasics.io/certificate/CB-49-579515",
            desc: "Comprehensive certification covering end-to-end Power BI analytics, complex DAX measures, data modeling, automated ETL refreshes, and executive dashboard development.",
            details: "This certification validates proficiency in building Power BI business intelligence solutions. Key competencies include advanced data modeling across 10+ relational tables, complex DAX calculations (Time Intelligence, CALCULATE, RankX), automated ETL refreshes via Power Query, and designing executive multi-page dashboards with drill-through capabilities.",
            skills: ["Power BI", "DAX Measures", "Power Query", "Data Modeling", "Business Intelligence", "Star Schema"],
            previewImg: "https://images.codebasics.io/filters:format(webp)/fit-in/650x650/uploads/learner-portfolio/projects/screenshot/579515/68b4025a1b813/69069e9b05.png"
        },
        {
            badge: "Codebasics Certified",
            issuer: "Codebasics Platform",
            title: "SQL Beginner to Advanced For Data Professionals",
            status: "Verified Credential",
            certId: "CB-50-579515",
            certUrl: "https://codebasics.io/certificate/CB-50-579515",
            desc: "Advanced database engineering certification demonstrating mastery in writing complex T-SQL queries, window functions, stored procedures, subqueries, and performance tuning.",
            details: "Validates advanced SQL query engineering and relational database design. Demonstrates expertise in writing complex multi-table JOIN queries, window functions (ROW_NUMBER, DENSE_RANK, LEAD, LAG), performance tuning via indexing strategies, creating automated stored procedures and dynamic database views.",
            skills: ["SQL Server", "Window Functions", "Stored Procedures", "Query Optimization", "Database Indexing", "T-SQL"],
            previewImg: "https://images.codebasics.io/filters:format(webp)/fit-in/650x650/uploads/learner-portfolio/projects/screenshot/579515/68b3dfb7533a6/6bbd1e8fe4.png"
        },
        {
            badge: "Codebasics Certified",
            issuer: "Codebasics Platform",
            title: "Excel: Mother of Business Intelligence",
            status: "Verified Credential",
            certId: "CB-51-579515",
            certUrl: "https://codebasics.io/certificate/CB-51-579515",
            desc: "Foundational business intelligence certification focusing on advanced Excel data wrangling, dynamic pivot tables, Power Query data transformations, and automated reporting routines.",
            details: "Validates comprehensive mastery over Microsoft Excel for business analytics and data reporting. Focuses on Power Query ETL routines, dynamic Pivot Tables, nested formulas (VLOOKUP, INDEX/MATCH, XLOOKUP), conditional formatting, and creating interactive sales & financial dashboards.",
            skills: ["Excel BI", "Pivot Tables", "Power Query", "Data Cleansing", "Financial Modeling", "Macros"],
            previewImg: "https://images.codebasics.io/filters:format(webp)/fit-in/650x650/uploads/learner-portfolio/projects/screenshot/579515/68b3dfb765227/fbdbde466f.png"
        },
        {
            badge: "Microsoft Certified",
            issuer: "Microsoft Official Credential",
            title: "Microsoft Certified: Power BI Data Analyst Associate",
            status: "Microsoft Credential",
            certId: "PL-300",
            certUrl: "https://learn.microsoft.com/credentials/certifications/data-analyst-associate/",
            desc: "Covers preparing and modeling data, visualizing and analyzing it, and managing and securing Power BI.",
            details: "Covers preparing data, modeling data, visualizing and analyzing data, and managing and securing Power BI.",
            skills: ["Power BI", "DAX", "Power Query", "Data Modeling"],
            previewImg: ""
        }
    ];

    const projectModal = document.getElementById('project-modal');
    const modalDynamicContent = document.getElementById('modal-dynamic-content');
    const modalClose = document.getElementById('modal-close');
    let currentSlide = 0;
    let modalScreenshots = [];

    function openProjectModal(index) {
        const project = projectsData[index];
        if (!project) return;

        currentSlide = 0;
        modalScreenshots = project.screenshots || [];

        const techTagsHtml = project.tech.map(t => `<span class="modal-tool-tag">${t}</span>`).join('');

        let carouselHtml = '';
        if (modalScreenshots.length > 0) {
            const slidesHtml = modalScreenshots.map((shot, idx) => `
                <div class="carousel-slide ${idx === 0 ? 'active' : ''}">
                    <a href="${shot.url}" target="_blank" rel="noopener noreferrer" title="Open in full size"><img src="${shot.url}" alt="${shot.caption}" loading="lazy" /></a>
                    <div class="carousel-caption">${shot.caption}</div>
                </div>
            `).join('');

            const navButtons = modalScreenshots.length > 1 ? `
                <button class="carousel-btn prev" id="carousel-prev" aria-label="Previous image"><i class="bi bi-chevron-left"></i></button>
                <button class="carousel-btn next" id="carousel-next" aria-label="Next image"><i class="bi bi-chevron-right"></i></button>
            ` : '';

            carouselHtml = `
                <div class="modal-carousel">
                    <div class="carousel-slides">
                        ${slidesHtml}
                    </div>
                    ${navButtons}
                </div>
            `;
        }

        let linksHtml = '';
        if (project.live) {
            linksHtml += `<a href="${project.live}" target="_blank" rel="noopener noreferrer" class="modal-btn-link live"><i class="bi bi-box-arrow-up-right"></i> ${project.liveLabel}</a>`;
        }
        if (project.github) {
            linksHtml += `<a href="${project.github}" target="_blank" rel="noopener noreferrer" class="modal-btn-link github"><i class="bi bi-github"></i> GitHub Repository</a>`;
        }
        if (project.linkedin) {
            linksHtml += `<a href="${project.linkedin}" target="_blank" rel="noopener noreferrer" class="modal-btn-link linkedin"><i class="bi bi-linkedin"></i> LinkedIn Post</a>`;
        }
        if (project.youtube) {
            const watchUrl = project.youtube.replace('/embed/', '/watch?v=');
            linksHtml += `<a href="${watchUrl}" target="_blank" rel="noopener noreferrer" class="modal-btn-link youtube"><i class="bi bi-youtube"></i> Watch Video</a>`;
        }

        let videoHtml = '';
        if (project.youtube) {
            const videoId = project.youtube.split('/embed/')[1];
            if (videoId) {
                const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;
                const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
                videoHtml = `
                    <div class="modal-video-section" style="margin-top: 24px;">
                        <h4 style="font-size: 1rem; font-weight: 700; margin-bottom: 12px; color: var(--text-main);">Video Walkthrough</h4>
                        <a href="${watchUrl}" target="_blank" rel="noopener noreferrer" class="video-thumbnail-card">
                            <img src="${thumbnailUrl}" alt="Watch ${project.title} Video Walkthrough" />
                            <div class="video-play-overlay">
                                <div class="play-icon-circle"><i class="bi bi-play-fill"></i></div>
                                <span>Watch Walkthrough on YouTube</span>
                            </div>
                        </a>
                    </div>
                `;
            }
        }

        let powerBiHtml = '';
        if (project.powerbi) {
            powerBiHtml = `
                <div class="modal-powerbi-section" style="margin-top: 24px;">
                    <h4 style="font-size: 1rem; font-weight: 700; margin-bottom: 12px; color: var(--text-main);">Interactive Live Report Preview</h4>
                    <div style="position: relative; width: 100%; height: 0; padding-bottom: 56.25%; border-radius: 8px; overflow: hidden; border: 1px solid rgba(0,0,0,0.15); margin-bottom: 12px; box-shadow: var(--shadow-sm); background: #fcfcfc;">
                        <iframe title="${project.title} Power BI Report" src="${project.powerbi}" frameborder="0" allowFullScreen="true" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"></iframe>
                    </div>
                    <a href="${project.powerbi}" target="_blank" rel="noopener noreferrer" class="modal-btn-link" style="width: 100%; justify-content: center; padding: 12px; background: #f2c811; color: #000; font-weight: bold; border-radius: 6px; display: flex; align-items: center; gap: 8px;">
                        <i class="bi bi-box-arrow-up-right"></i> Open Report in Full Window
                    </a>
                </div>
            `;
        }

        const diagramHtml = project.diagram ? `
            <figure class="modal-diagram">
                <a href="${project.diagram.url}" target="_blank" rel="noopener noreferrer">
                    <img src="${project.diagram.url}" alt="${project.title}: ${project.diagram.caption}" width="2000" height="1125" />
                </a>
                <figcaption>${project.diagram.caption}. <span>Select the picture to see it in full size.</span></figcaption>
            </figure>
        ` : '';

        const renderSection = section => `
            <div class="modal-details-section">
                <h4>${section.title}</h4>
                ${section.text ? `<p class="modal-details-text">${section.text}</p>` : ''}
                ${section.steps ? `<ol class="modal-list">${section.steps.map(item => `<li>${item}</li>`).join('')}</ol>` : ''}
                ${section.list ? `<ul class="modal-list">${section.list.map(item => `<li>${item}</li>`).join('')}</ul>` : ''}
            </div>
        `;

        const toolsAndLinksHtml = `
            <div class="modal-tools-section">
                <h4>Tools & Technologies</h4>
                <div class="modal-tools-list">
                    ${techTagsHtml}
                </div>
            </div>
            ${linksHtml ? `<div class="modal-links-row">${linksHtml}</div>` : ''}
        `;

        // Projects with a diagram have more text or fewer pictures, so the right column takes the last sections
        const mediaHtml = carouselHtml + videoHtml + powerBiHtml;
        const leftCount = !project.diagram ? project.sections.length : mediaHtml ? 3 : 2;
        const leftSections = project.sections.slice(0, leftCount);
        const rightSections = project.sections.slice(leftCount);

        modalDynamicContent.innerHTML = `
            <div class="modal-header-section">
                <div class="modal-badge-row">
                    <span class="modal-project-badge">${project.badge}</span>
                    <div class="modal-tool-icon">${project.toolIcon}</div>
                </div>
                <h2 class="modal-title">${project.title}</h2>
                <p class="modal-domain">Domain/Function: <span>${project.domain}</span></p>
                <p class="modal-summary">${project.desc}</p>
            </div>
            ${diagramHtml}
            <div class="modal-grid">
                <div class="modal-info-col">
                    ${leftSections.map(renderSection).join('')}
                    ${project.diagram ? '' : toolsAndLinksHtml}
                </div>
                <div class="modal-visuals-col">
                    ${mediaHtml}
                    ${project.diagram ? rightSections.map(renderSection).join('') + toolsAndLinksHtml : ''}
                </div>
            </div>
        `;

        const prevBtn = document.getElementById('carousel-prev');
        const nextBtn = document.getElementById('carousel-next');

        if (prevBtn && nextBtn) {
            prevBtn.addEventListener('click', showPrevSlide);
            nextBtn.addEventListener('click', showNextSlide);
        }

        projectModal.classList.add('active');
        projectModal.scrollTop = 0;
        document.body.style.overflow = 'hidden';
    }

    function openCertModal(index) {
        const cert = certificationsData[index];
        if (!cert) return;

        const skillsTagsHtml = cert.skills.map(s => `<span class="modal-tool-tag">${s}</span>`).join('');
        const isMs = cert.badge.includes("Microsoft");
        const badgeStyle = isMs ? "background: #eff6ff; color: #2563eb; border: 1px solid rgba(37,99,235,0.2);" : "background: #ecfdf5; color: #059669; border: 1px solid rgba(5,150,105,0.2);";
        const btnStyle = isMs ? "background: #2563eb; color: #ffffff;" : "background: #059669; color: #ffffff;";
        const badgeIcon = isMs ? '<i class="bi bi-patch-check-fill"></i>' : '<i class="bi bi-shield-check"></i>';

        modalDynamicContent.innerHTML = `
            <div class="modal-grid">
                <div class="modal-info-col">
                    <div class="modal-header-section">
                        <div class="modal-badge-row">
                            <span class="modal-project-badge" style="${badgeStyle}">${badgeIcon} ${cert.badge}</span>
                        </div>
                        <h2 class="modal-title" style="margin-top: 8px;">${cert.title}</h2>
                        <p class="modal-domain">Credential ID: <strong>${cert.certId}</strong> • Status: <span style="color: ${isMs ? '#2563eb' : '#059669'}; font-weight: 700;">${cert.status}</span></p>
                    </div>

                    <div class="modal-desc-section">
                        <h4>Overview</h4>
                        <p class="modal-desc-text">${cert.desc}</p>
                    </div>

                    <div class="modal-details-section">
                        <h4>Skills & Competencies Validated</h4>
                        <p class="modal-details-text">${cert.details}</p>
                    </div>

                    <div class="modal-tools-section">
                        <h4>Core Topics Certified</h4>
                        <div class="modal-tools-list">
                            ${skillsTagsHtml}
                        </div>
                    </div>

                    <div class="modal-links-row" style="margin-top: 24px;">
                        <a href="${cert.certUrl}" target="_blank" rel="noopener noreferrer" class="modal-btn-link" style="${btnStyle} width: 100%; justify-content: center; font-size: 1rem; padding: 14px 20px;">
                            <i class="bi bi-box-arrow-up-right"></i> Verify Official Credential (${cert.certId})
                        </a>
                    </div>
                </div>

                <div class="modal-visuals-col">
                    <div class="modal-carousel" style="margin-bottom: 0;">
                        <div class="carousel-slide active" style="text-align: center; padding: 24px; background: #ffffff; display: flex; flex-direction: column; align-items: center; justify-content: center;">
                            <img src="${cert.previewImg}" alt="${cert.title} Badge Preview" style="max-height: 280px; width: auto; max-width: 100%; margin: 0 auto; display: block; border-radius: var(--border-radius-lg); object-fit: contain;" onerror="this.style.display='none'; document.getElementById('badge-fallback-${index}').style.display='flex';" />
                            <div id="badge-fallback-${index}" style="display: none; flex-direction: column; align-items: center; justify-content: center; padding: 40px 20px; background: var(--color-primary-light); border: 2px dashed var(--color-primary); border-radius: var(--border-radius-xl); width: 100%;">
                                <i class="bi bi-patch-check-fill" style="font-size: 4rem; color: var(--color-primary); margin-bottom: 12px;"></i>
                                <h3 style="font-size: 1.2rem; font-weight: 800; color: var(--text-main); margin-bottom: 4px;">${cert.title}</h3>
                                <span style="font-size: 0.9rem; font-weight: 700; color: var(--color-primary);">Credential ID: ${cert.certId}</span>
                            </div>
                            <div class="carousel-caption" style="margin-top: 16px; width: 100%;">Official Verified Credential Badge (${cert.certId})</div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        projectModal.classList.add('active');
        projectModal.scrollTop = 0;
        document.body.style.overflow = 'hidden';
    }

    function showSlide(index) {
        const slides = document.querySelectorAll('.carousel-slide');
        if (slides.length === 0) return;

        slides[currentSlide].classList.remove('active');
        currentSlide = (index + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
    }

    function showNextSlide() {
        showSlide(currentSlide + 1);
    }

    function showPrevSlide() {
        showSlide(currentSlide - 1);
    }

    function closeProjectModal() {
        projectModal.classList.remove('active');
        document.body.style.overflow = '';

        const iframes = modalDynamicContent.querySelectorAll('iframe');
        iframes.forEach(iframe => {
            iframe.src = '';
        });

        setTimeout(() => {
            if (!projectModal.classList.contains('active')) {
                modalDynamicContent.innerHTML = '';
            }
        }, 400);
    }

    document.querySelectorAll('[data-project-index]').forEach(element => {
        element.addEventListener('click', (e) => {
            if (e.target.closest('a') && !e.target.closest('.btn-view-details')) {
                return;
            }
            e.preventDefault();
            const index = parseInt(element.getAttribute('data-project-index'));
            openProjectModal(index);
        });
    });

    document.querySelectorAll('[data-cert-index]').forEach(element => {
        element.addEventListener('click', (e) => {
            if (e.target.closest('.btn-cert-direct')) {
                return;
            }
            e.preventDefault();
            const index = parseInt(element.getAttribute('data-cert-index'));
            openCertModal(index);
        });
    });

    modalClose.addEventListener('click', closeProjectModal);

    projectModal.addEventListener('click', (e) => {
        if (e.target === projectModal || e.target.classList.contains('modal-wrapper')) {
            closeProjectModal();
        }
    });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && projectModal.classList.contains('active')) {
            closeProjectModal();
        }
    });

    /* Certifications Horizontal Slider Scroll logic & Dynamic Graying / Disabled State */
    const certTrack = document.getElementById('certifications-track');
    const certPrevBtn = document.getElementById('cert-scroll-prev');
    const certNextBtn = document.getElementById('cert-scroll-next');

    if (certTrack && certPrevBtn && certNextBtn) {
        function updateScrollButtons() {
            const scrollLeft = certTrack.scrollLeft;
            const maxScrollLeft = certTrack.scrollWidth - certTrack.clientWidth;
            
            if (scrollLeft <= 8) {
                certPrevBtn.classList.add('disabled');
            } else {
                certPrevBtn.classList.remove('disabled');
            }

            if (scrollLeft >= maxScrollLeft - 8) {
                certNextBtn.classList.add('disabled');
            } else {
                certNextBtn.classList.remove('disabled');
            }
        }

        certNextBtn.addEventListener('click', () => {
            certTrack.scrollBy({ left: 460, behavior: 'smooth' });
        });
        certPrevBtn.addEventListener('click', () => {
            certTrack.scrollBy({ left: -460, behavior: 'smooth' });
        });

        certTrack.addEventListener('scroll', updateScrollButtons);
        window.addEventListener('resize', updateScrollButtons);
        setTimeout(updateScrollButtons, 300);
        updateScrollButtons();
    }
});
