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
    const projectsData = [
        {
            badge: "Lakehouse & Real-Time ML",
            toolIcon: '<i class="bi bi-shield-lock-fill" style="font-size: 24px; color: var(--color-primary);"></i>',
            title: "Real-Time Transaction Fraud & Anomaly Detection Platform",
            domain: "FinTech & Fraud Analytics",
            desc: "A personal Databricks project: a Lakehouse platform for real-time transaction processing, anomaly detection, rolling customer velocity windows (5m/10m), and low-latency machine learning inference powered by Databricks, Spark Structured Streaming, Delta Lake, Unity Catalog, and MLflow.",
            details: "<strong>🚀 Project Summary</strong><br>A personal Databricks project: a Lakehouse platform for real-time transaction processing, anomaly detection, rolling velocity feature calculation, and low-latency machine learning inference powered by Databricks, Apache Spark Structured Streaming, Delta Lake, Unity Catalog, and MLflow.<br><br><strong>📊 System Architecture</strong><br><pre style='background: #1e1e24; color: #abb2bf; padding: 12px; border-radius: 6px; font-family: monospace; font-size: 0.85rem; line-height: 1.4; overflow-x: auto; margin: 8px 0;'>FastAPI Simulator & Incoming Feeds (/Volumes/fraud_dev/staging/)\n          │\n          ▼\nBronze Layer (Auto Loader with Schema Evolution & Quarantine Routing)\n          │\n          ▼\nSilver Layer (Spark Structured Streaming + 30m Watermarking + Deduplication)\n          │\n          ▼\nFeature Store & Velocity Windows (5-min & 10-min Customer Burst Tracking)\n          │\n          ▼\nMLflow Model Governance & Dynamic Model Resolution (PR-AUC Optimized)\n          │\n          ▼\nGold Decision Layer (BLOCK / REVIEW / ALLOW Actions + Balance Reconciliation)</pre><br><strong>✨ Key Features</strong><br>• <strong>Medallion Lakehouse Processing:</strong> Staging in Unity Catalog Volumes, append-only raw ingestion via Auto Loader, cleansed and typed Silver domain entities with quarantine routing for rejects, and business decision tier in Gold.<br>• <strong>Real-Time Streaming & Watermarking:</strong> Micro-batch Spark Structured Streaming with stateful deduplication and 30-minute late-data watermarking to avoid unbounded memory expansion.<br>• <strong>Rolling Velocity Windows:</strong> Real-time customer transaction burst features over 5-minute and 10-minute sliding windows combined with historical baseline ratios.<br>• <strong>MLflow Model Governance:</strong> Models optimized for PR-AUC registered under Unity Catalog (<code>fraud_dev.ml.fraud_detection_model</code>), with active model resolution via control status tables.<br>• <strong>Reconciliation & Idempotency:</strong> Automated mathematical verification (Bronze = Silver + Quarantine) and fault recovery replay testing.<br><br><strong>💡 Engineering Highlights</strong><br>• Anomaly routing and deterministic high-value rule filtering.<br>• Unity Catalog Volumes governance and Databricks Asset Bundles (DAB) CI/CD automation.<br>• Complete cross-layer auditability and automated file archiving.",
            github: "https://github.com/pavankumarM1998/Real-Time-Transaction-Fraud-Anomaly-Detection-Platform_Databricks",
            linkedin: "",
            tech: ["Databricks", "Spark Streaming", "Delta Lake", "Unity Catalog", "MLflow", "PySpark", "DAB", "Python"],
            screenshots: [
                { url: "fraud_detection_architecture.png", caption: "Databricks Lakehouse Real-Time Fraud & Anomaly Detection Pipeline Architecture" }
            ],
            youtube: "",
            powerbi: ""
        },
        {
            badge: "Lakehouse CDC & SCD Type 2",
            toolIcon: '<i class="bi bi-person-lines-fill" style="font-size: 24px; color: var(--color-primary);"></i>',
            title: "Customer 360 CDC Platform",
            domain: "Customer Analytics & Lakehouse",
            desc: "A personal Databricks Lakehouse project executing end-to-end Change Data Capture (CDC), Slowly Changing Dimensions (SCD Type 2), and Medallion Architecture processing for Customer 360 analytics orchestrated with Databricks Asset Bundles (DAB).",
            details: "<strong>🚀 Project Summary</strong><br>A personal data engineering project built on Databricks Lakehouse, leveraging Delta Lake, Unity Catalog, and Databricks Asset Bundles (DAB) to build a 360-degree customer view with full historical dimension tracking.<br><br><strong>📊 System Architecture</strong><br><pre style='background: #1e1e24; color: #abb2bf; padding: 12px; border-radius: 6px; font-family: monospace; font-size: 0.85rem; line-height: 1.4; overflow-x: auto; margin: 8px 0;'>Source Ingestion Feeds (/Volumes/customer360_dev/staging/source_files/)\n          │\n          ▼\nBronze Layer (Raw Delta Tables across 8 Domains with Schema Validation)\n          │\n          ▼\nSilver Layer (Cleansed, Standardized, Deduplicated Entities & Quality Rules)\n          │\n          ▼\nGold Analytical Layer (SCD Type 2 History, Fact Tables & agg_customer_360)\n          │\n          ▼\nDatabricks Asset Bundles (DAB) Orchestration, Watermarking & Audit Controls</pre><br><strong>✨ Key Features</strong><br>• <strong>Medallion Lakehouse Architecture:</strong> Multi-layer refinement across 8 domains (customers, addresses, subscriptions, products, orders, order items, payments, support tickets).<br>• <strong>Incremental CDC Processing:</strong> Automated change detection (INSERT, UPDATE, DELETE) with watermark tracking and reconciliation controls.<br>• <strong>Slowly Changing Dimensions (SCD Type 2):</strong> Complete historical versioning (<code>effective_start_date</code>, <code>effective_end_date</code>, <code>is_current</code>) for customer dimensions.<br>• <strong>Unity Catalog Governance:</strong> Centralized data governance, schema isolation, volume management, and fine-grained access control.<br>• <strong>DAB Workflows:</strong> Modular Databricks Asset Bundles for initial and incremental master pipelines with failure recovery and restore routines.",
            github: "https://github.com/pavankumarM1998/Customer-360-CDC-Platform_Databricks",
            linkedin: "",
            tech: ["Databricks", "Delta Lake", "Unity Catalog", "CDC", "SCD Type 2", "PySpark", "DAB", "SQL"],
            screenshots: [
                { url: "customer_cdc_architecture.png", caption: "Customer 360 Databricks Lakehouse Medallion Architecture & SCD Type 2 Flow" }
            ],
            youtube: "",
            powerbi: ""
        },
        {
            badge: "Databricks & Power BI",
            toolIcon: '<i class="bi bi-car-front-fill" style="font-size: 24px; color: var(--color-primary);"></i>',
            title: "Veyro: Real-Time Ride Analytics on Databricks",
            domain: "Data Engineering & Ride Analytics",
            desc: "A personal data engineering project for a fictional ride-hailing company. A ride booked in a web app is loaded, cleaned, checked and added to the reporting tables in about two minutes, and everything runs inside Databricks. All ride data is simulated.",
            details: "<strong>📊 System Architecture</strong><br><pre style='background: #1e1e24; color: #abb2bf; padding: 12px; border-radius: 6px; font-family: monospace; font-size: 0.85rem; line-height: 1.4; overflow-x: auto; margin: 8px 0;'>Web app bookings + 2,000 past rides (JSON)\n          │\n          ▼\nBronze: raw data, loaded by Auto Loader\n          │\n          ▼\nSilver: cleaned, with repeats removed\n          │\n          ▼\nGold: star schema and reporting views\n          │\n          ▼\nReconciliation: 24 checks\n          │\n          ▼\nPower BI report + Genie chat</pre><strong>✨ Key Features</strong><br>• A Databricks job starts by itself when a new booking file arrives.<br>• Live bookings and 2,000 past rides are combined in the same tables.<br>• 24 reconciliation checks run every time, and the job fails if the layers do not match.<br>• City changes are kept as history (SCD Type 2).<br>• Unreadable bookings are set aside with their original text.<br>• Every notebook cell can be run again without errors or double counting.<br>• The job, its trigger and the chat are deployed as code with Databricks Asset Bundles.<br><br><strong>💬 Chat With the Data</strong><br>• A Genie chat answers questions in plain English and shows the SQL it used.<br>• It reads a view with no personal details, and is tested with 20 benchmark questions.<br><br><strong>🧪 Test Results</strong><br>• Two bookings made in the web app reached the gold tables in 2 minutes 12 seconds.<br>• One ride deleted from gold was caught by 5 checks.<br>• Moving $10 between two rides, which keeps the total equal, was caught by the ride-by-ride check.<br><br><strong>📈 Power BI Report</strong><br>• Four pages: Executive Overview, Trips & Bookings, Driver & Vehicle Performance, and Passenger & Financial Insights.<br>• The report uses import mode, so the published copy is a snapshot until it is refreshed.",
            github: "https://github.com/pavankumarM1998/Veyro-Databricks-project",
            linkedin: "",
            tech: ["Databricks", "PySpark", "Spark SQL", "Auto Loader", "Delta Lake", "Unity Catalog", "Asset Bundles", "Genie", "FastAPI", "Power BI", "DAX"],
            screenshots: [
                { url: "veyro_architecture.png", caption: "Bookings and past rides flow through bronze, silver and gold in Databricks to Power BI and a Genie chat" }
            ],
            youtube: "",
            powerbi: "https://app.powerbi.com/view?r=eyJrIjoiYmY2MmVmNGEtNDY0NC00MWQxLWJkOTctYzY5MzhjNTJhNTBlIiwidCI6ImM2ZTU0OWIzLTVmNDUtNDAzMi1hYWU5LWQ0MjQ0ZGM1YjJjNCJ9"
        },
        {
            badge: "ADF & Cloud Project",
            toolIcon: '<i class="bi bi-cloud" style="font-size: 24px; color: var(--color-primary);"></i>',
            title: "Advanced ADF Data Pipelines",
            domain: "Cloud Integration & ETL",
            desc: "A set of practice Azure Data Factory pipelines featuring Change Data Capture (CDC) watermarks, dynamic schema mappings, REST pagination offset ranges, switch-based file routing, and Logic App notifications.",
            details: "This personal project is a set of practice orchestration pipelines in Azure Data Factory (ADF).\n\nIt implements Change Data Capture (CDC) via watermark database tables to load delta data incrementally, ensuring efficient database synchronization. It features dynamic schema mapping, allowing a single pipeline to load multiple tables dynamically by fetching mapping metadata. The pipeline handles REST API data ingestion with dynamic offset pagination, routes files dynamically to landing/archive storage based on validation rules, and triggers automated email notifications using Azure Logic Apps webhooks on pipeline completion or failure.",
            github: "https://github.com/pavankumarM1998/ADF-Project",
            linkedin: "",
            tech: ["Azure Data Factory", "Azure SQL", "ADLS Gen2", "Logic Apps", "ETL/ELT", "REST APIs", "CDC"],
            screenshots: [
                { url: "adf_pipeline_architecture.png", caption: "Azure Data Factory ELT pipeline architecture workflow" }
            ],
            youtube: "",
            powerbi: ""
        },
        {
            badge: "PowerBI Project",
            toolIcon: '<img src="https://files.codebasics.io/v3/images-webp/tools/pow-b.png" alt="Power BI Icon" />',
            title: "Business Insights 360 Dashboard",
            domain: "Business & Data Domains",
            desc: "A personal Power BI project for AtliQ Hardwares, a sample business case, replacing Excel reports with interactive dashboards and robust data models to deliver real-time insights and support informed business decisions.",
            details: "The goal of this project was to create a single Power BI report usable by stakeholders from sales, marketing, finance, and the executive team. The focus was on robust data modeling, user-centric report design, and enabling drillable insights for deeper analysis.\n\nThroughout the project, I gained experience with Power Query (basic and advanced), developed both basic and complex DAX formulas, and managed data modeling involving over 10 tables. I also honed skills in selecting appropriate visuals, applying dashboard design principles, using bookmarks, deploying reports on Power BI Service, and incorporating stakeholder feedback. Additionally, I worked with key sales, marketing, finance, and supply chain metrics.",
            github: "https://github.com/pavankumarM1998/Business-Insights-360-Dashboard-for-Finance-Sales-Marketing-and-Supply-Chain",
            linkedin: "",
            tech: ["Power BI", "Power Query", "DAX", "MySQL", "Excel", "Data Modeling", "Star Schema"],
            screenshots: [
                { url: "https://images.codebasics.io/filters:format(webp)/fit-in/650x650/uploads/learner-portfolio/projects/screenshot/579515/68b4025a1b813/69069e9b05.png", caption: "Design a user-centric, empathetic landing page integrated within the dashboard to enhance user experience and engagement." },
                { url: "https://images.codebasics.io/filters:format(webp)/fit-in/650x650/uploads/learner-portfolio/projects/screenshot/579515/68b4025a3238a/60c9fc169e.png", caption: "Data modelling involving 10+ tables" }
            ],
            youtube: "https://www.youtube.com/embed/fCODzCKFaA4",
            powerbi: "https://app.powerbi.com/view?r=eyJrIjoiMjY1ODE4MjQtNGQyNS00ZGI4LWIyMjctNGE2MjAxMjUyZDYyIiwidCI6ImM2ZTU0OWIzLTVmNDUtNDAzMi1hYWU5LWQ0MjQ0ZGM1YjJjNCJ9"
        },
        {
            badge: "PowerBI Project",
            toolIcon: '<img src="https://files.codebasics.io/v3/images-webp/tools/pow-b.png" alt="Power BI Icon" />',
            title: "Travel & Hotel Insights",
            domain: "Travel and Hotel",
            desc: "Provides deep analytics into 2021 travel/hotel booking performance. Evaluates user demographics, trip revenues, flight performances, and room occupancies to drive revenue management.",
            details: "This Power BI dashboard provides comprehensive insights into travel and hotel booking performance for the year 2021. It assists stakeholders in understanding key business metrics related to trip revenues, user demographics, flight performance, and operations.\n\nThe dashboard enables detailed analysis by month, company, gender, age, flight and hotel details, supporting data-driven decisions in the travel and hospitality domain.",
            github: "https://github.com/pavankumarM1998/Travel-Hotel-Booking-Insights-Dashboard",
            linkedin: "https://www.linkedin.com/posts/m-pavan-kumar-235878168_powerbi-datavisualization-businessintelligence-activity-7378073514903293952-_rpp",
            tech: ["SQL", "Excel", "Python", "Pandas", "Power BI", "DAX", "Data Analysis"],
            screenshots: [
                { url: "https://images.codebasics.io/filters:format(webp)/fit-in/650x650/uploads/learner-portfolio/projects/screenshot/579515/68dd4b7236ab1/5d71db93f2.png", caption: "Executive Summary: This tab offers a high-level summary of the overall travel business performance" },
                { url: "https://images.codebasics.io/filters:format(webp)/fit-in/650x650/uploads/learner-portfolio/projects/screenshot/579515/68dd4b723f84d/bd5f7d52b3.png", caption: "Travel Insights (Flight Details): This tab dives into flight-specific performance metrics" }
            ],
            youtube: "",
            powerbi: "https://app.powerbi.com/view?r=eyJrIjoiZGNiYzgwNGItMTAzZC00MjMwLTgyMjctYTQzMWU1YTBlNWEzIiwidCI6ImM2ZTU0OWIzLTVmNDUtNDAzMi1hYWU5LWQ0MjQ0ZGM1YjJjNCJ9"
        },
        {
            badge: "PowerBI Project",
            toolIcon: '<img src="https://files.codebasics.io/v3/images-webp/tools/pow-b.png" alt="Power BI Icon" />',
            title: "Snitch Clothing Sales Overview",
            domain: "Clothing & Retail",
            desc: "An interactive sales dashboard consolidating e-commerce KPIs (revenue, orders, YoY growth, product categories performance, and client segment analysis) from raw database engines.",
            details: "Summary:\nThis interactive Power BI dashboard was designed to empower decision-makers with a data-driven view of key metrics and trends. By focusing on user-centric design and drillable insights, the dashboard allows stakeholders from sales, marketing, finance, and operations to make informed decisions that drive business growth.\n\nTools Used:\nPower BI, DAX, Data Modeling, Data Visualization. Through the use of advanced data modeling techniques, DAX formulas, and a careful selection of data visualizations, this dashboard brings complex datasets to life, turning raw data into actionable insights.\n\nProject Outcome:\nThis project showcases how data, when visualized effectively, tells the story of business performance and growth. By leveraging key metrics across multiple dimensions, stakeholders can understand both current performance and forecast future trends, unlocking opportunities for scaling and long-term success.",
            github: "https://github.com/pavankumarM1998/Snitch-.git",
            linkedin: "https://www.linkedin.com/posts/m-pavan-kumar-235878168_powerbi-dataanalytics-businessintelligence-activity-7372831374585589761-C61-",
            tech: ["SQL Server", "MySQL", "Python", "Power BI", "DAX", "Sales KPIs", "E-commerce Analytics"],
            screenshots: [
                { url: "https://images.codebasics.io/filters:format(webp)/fit-in/650x650/uploads/learner-portfolio/projects/screenshot/579515/68d0ad22968ec/d311716626.png", caption: "Insights into best-selling categories, product contributions, and identification of slow-moving items." },
                { url: "https://images.codebasics.io/filters:format(webp)/fit-in/650x650/uploads/learner-portfolio/projects/screenshot/579515/68d0ad22a1d25/1f32c36e8b.png", caption: "Tracked throughout the dashboard to provide a clear view of financial performance, helping stakeholders optimize strategies for growth." }
            ],
            youtube: "https://www.youtube.com/embed/jvnoa2tez3Y",
            powerbi: "https://app.powerbi.com/reportEmbed?reportId=d450661b-4284-437e-99ef-e999c80104f2"
        },
        {
            badge: "PowerBI Project",
            toolIcon: '<img src="https://files.codebasics.io/v3/images-webp/tools/pow-b.png" alt="Power BI Icon" />',
            title: "T20 World Cup 2024 Analysis",
            domain: "Sports Analytics",
            desc: "Sports analytics platform categorizing tournament performers into squad roles (finishers, power hitters, anchors, fast bowlers) to provide dynamic insights for managers and teams.",
            details: "This Power BI dashboard offers a comprehensive analysis of team and player performances in the Men’s T20 World Cup 2024. Designed for sports analysts, fans, and fantasy league players, the dashboard provides interactive insights into squad selection, player roles, and tournament statistics.\n\nUsers can explore player data by team and analyze performance across five distinct roles: Power Hitters, Anchors, Finishers, All-rounders, and Specialist Fast Bowlers, based on well-defined statistical conditions. It also features a Best Performers section, showcasing top players and aggregated tournament stats.",
            github: "https://github.com/pavankumarM1998/Men-s-T20-WC-2024?tab=readme-ov-file",
            linkedin: "https://www.linkedin.com/posts/m-pavan-kumar-235878168_t20worldcup2024-cricketinsights-sportsdata-activity-7251056425664192513-DR2D",
            tech: ["Power BI", "Power Query", "Data Modeling", "DAX", "Sports Visualization"],
            screenshots: [
                { url: "https://images.codebasics.io/filters:format(webp)/fit-in/650x650/uploads/learner-portfolio/projects/screenshot/579515/68b59b0ce8da0/ffec98c405.png", caption: "Players who qualify as Power Hitters based on specific performance criteria. It combines both statistical and visual analysis to assess batting impact" },
                { url: "https://images.codebasics.io/filters:format(webp)/fit-in/650x650/uploads/learner-portfolio/projects/screenshot/579515/68b59b0d1030b/a74e64ea28.png", caption: "This will show overall tournament stats, and the points table." }
            ],
            youtube: "https://www.youtube.com/embed/UAhjld_kEdk",
            powerbi: "https://app.powerbi.com/view?r=eyJrIjoiNWViMDY2MTYtMDE4Yy00OWQ4LWJiNGMtMzkyY2I1NDkwNzM3IiwidCI6ImM2ZTU0OWIzLTVmNDUtNDAzMi1hYWU5LWQ0MjQ0ZGM1YjJjNCJ9"
        },
        {
            badge: "Excel Project",
            toolIcon: '<img src="https://files.codebasics.io/v3/images-webp/tools/exl-b.png" alt="Excel Icon" />',
            title: "Sales Analytics (FMCG)",
            domain: "Sales Domain",
            desc: "Customer performance evaluations and market performance reports utilizing Excel, Power Query, pivot tables, and DAX to optimize product distributions with respect to targets.",
            details: "I created a sales report in Excel using Pivot Tables, Power Query, and basic DAX to help businesses analyze sales performance and make data-driven decisions.\n\nThe report focuses on identifying effective customer discount strategies, supporting negotiations, and uncovering opportunities for market expansion. It provides insights into key sales metrics such as revenue, customer segments, and regional performance. With conditional formatting and a clean design, the dashboard is easy to navigate and visually highlights important trends and outliers. Users can interact with the report to filter data by product, region, or customer type, enabling a tailored analysis experience. The tool supports strategic planning while also offering value for day-to-day sales tracking.\n\nOutcome:\nThis project provides a reliable, scalable tool for sales analysis, helping businesses enhance customer satisfaction, increase revenue, and uncover new growth opportunities.",
            github: "https://github.com/pavankumarM1998/Sales-Analytics-FMCG-",
            linkedin: "",
            tech: ["Excel", "Power Query", "Pivot Tables", "DAX", "Sales Reporting", "Target Comparison"],
            screenshots: [
                { url: "https://images.codebasics.io/filters:format(webp)/fit-in/650x650/uploads/learner-portfolio/projects/screenshot/579515/68b3dfb7533a6/6bbd1e8fe4.png", caption: "Customer Performance Report: Provides net sales performance of each customer across years" },
                { url: "https://images.codebasics.io/filters:format(webp)/fit-in/650x650/uploads/learner-portfolio/projects/screenshot/579515/68b3dfb765227/fbdbde466f.png", caption: "Market performance vs Target report across years: Enables stakeholders to assess the country's performance and compare it to set targets." }
            ],
            youtube: "",
            powerbi: ""
        },
        {
            badge: "Web App",
            toolIcon: '<i class="bi bi-people-fill" style="font-size: 24px; color: var(--color-primary);"></i>',
            title: "PitchXI: IPL Squad Builder",
            domain: "Sports & Fan Apps",
            desc: "A web app to build and share an IPL playing XI. It also has player cards, prices, squad changes, fixtures, results and a points table for the current season.",
            details: "<strong>✨ Key Features</strong><br>• Pick a team and tap, click or drag players into the XI, with an impact player, a captain and at most 4 overseas players.<br>• Share the team as a picture or as text.<br>• Build a fantasy XI from both sides of a match, and vote for the winner.<br>• Sign in with Google, email or as a guest to save squads.<br><br><strong>⚙️ Automated Data Updates</strong><br>• A Python job on GitHub Actions runs three times a day.<br>• It reads public Wikipedia pages for squads, fixtures and results, and updates the live database.<br>• If a page is missing or incomplete, the stored data stays as it was.<br><br>This is a fan project. It is not connected with the IPL, the BCCI or any team.",
            live: "https://pitchxi.web.app",
            liveLabel: "Open PitchXI",
            github: "https://github.com/pavankumarM1998/IPL-Selection-Application",
            linkedin: "",
            tech: ["JavaScript", "HTML5", "CSS3", "Firebase Hosting", "Firebase Authentication", "Realtime Database", "Python", "GitHub Actions"],
            screenshots: [
                { url: "pitchxi_home.png", caption: "Teams page for the IPL 2027 season, with badges drawn for this site" }
            ],
            youtube: "",
            powerbi: ""
        },
        {
            badge: "Mobile & Web App",
            toolIcon: '<i class="bi bi-egg-fried" style="font-size: 24px; color: var(--color-primary);"></i>',
            title: "CookGenie: Indian Kitchen App",
            domain: "Food & Home",
            desc: "A kitchen app for Indian homes in English, Telugu, Hindi, Tamil and Kannada. It knows what is in the kitchen, suggests what to cook before food goes bad, plans the week and lists only what needs buying.",
            details: "<strong>✨ Key Features</strong><br>• 556 dishes from 17 regions of India, each with a photo and step-by-step cooking.<br>• A weekly meal plan based on the pantry, diet, allergies and festivals.<br>• A shopping list with only what the plan needs and the kitchen does not have.<br>• Food can be added by typing, by voice or by scanning a barcode.<br>• Works offline, and needs no account.<br><br><strong>🤖 Genie Assistant</strong><br>• Answers common cooking questions inside the app, without internet.<br>• A small Cloudflare server runs AI models that write new recipes and read photos of the fridge.<br><br><strong>📱 Where It Runs</strong><br>• One Flutter codebase for Android and the web.",
            live: "https://cookgenie.pages.dev",
            liveLabel: "Open CookGenie",
            github: "https://github.com/pavankumarM1998/Smartkichen/tree/feature/cookgenie",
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
            desc: "An Android app that connects farmers, crop buyers and transporters in India. It is free, has no ads, and is open for testing.",
            details: "<strong>👩‍🌾 For Farmers</strong><br>• Check mandi prices by crop and place, from data.gov.in.<br>• Get crop suggestions for the area and season.<br>• Ask an AI chat about crops, or send a crop photo.<br>• List crops for sale, accept bids, and keep farm records.<br><br><strong>🛒 For Buyers</strong><br>• Search crops for sale, place bids, and compare transport rates.<br><br><strong>🚚 For Transporters</strong><br>• See loads that need transport, send a rate, and update pickup and delivery.<br><br>The app works in English, Telugu, Hindi, Tamil and Kannada, though some text is still in English. This is a test version, and its source code is not public.",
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
                    <img src="${shot.url}" alt="${project.title} screenshot ${idx + 1}" loading="lazy" />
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

        modalDynamicContent.innerHTML = `
            <div class="modal-grid">
                <div class="modal-info-col">
                    <div class="modal-header-section">
                        <div class="modal-badge-row">
                            <span class="modal-project-badge">${project.badge}</span>
                            <div class="modal-tool-icon">${project.toolIcon}</div>
                        </div>
                        <h2 class="modal-title">${project.title}</h2>
                        <p class="modal-domain">Domain/Function: <span>${project.domain}</span></p>
                    </div>

                    <div class="modal-desc-section">
                        <h4>Summary</h4>
                        <p class="modal-desc-text">${project.desc}</p>
                    </div>

                    <div class="modal-details-section">
                        <h4>Project Details</h4>
                        <div class="modal-details-text">${project.details}</div>
                    </div>

                    <div class="modal-tools-section">
                        <h4>Tools & Technologies</h4>
                        <div class="modal-tools-list">
                            ${techTagsHtml}
                        </div>
                    </div>

                    ${linksHtml ? `<div class="modal-links-row">${linksHtml}</div>` : ''}
                </div>

                <div class="modal-visuals-col">
                    ${carouselHtml}
                    ${videoHtml}
                    ${powerBiHtml}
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
