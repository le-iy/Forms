
window.PandoraQuizzes.register({
  id: "IT0049-M05-F05",
  subject: "IT0049",
  module: 5,
  assessmentGroup: "assessment-3",
  title: "Formative Assessment 5",
  kind: "formative",
  version: 1,
  description: "20-item formative assessment on Laravel fundamentals, Blade templates, Artisan, web routes, controllers, environment configuration, and CodeIgniter comparisons. Original score: 20/20.",
  createdAt: "2026-11-28T19:39:00+08:00",
  showOnHome: true,
  questions: [
    {
      id: "q1",
      type: "identification",
      question: "What Laravel folder commonly contains Blade templates?",
      correctAnswer: "resources/views",
      explanation: "Laravel stores its application view templates in the resources/views directory by convention. Blade templates usually use the .blade.php file extension. For example, resources/views/welcome.blade.php can be loaded using view('welcome'). This separates presentation templates from controller logic and publicly accessible assets.",
      reference: "IT0049 Module 5 — Laravel Directory Structure; Laravel Documentation: Views"
    },
    {
      id: "q2",
      type: "multiple_choice",
      question: "Which command starts a local Laravel development server?",
      options: [
        "composer run view",
        "artisan public",
        "php laravel start",
        "php artisan serve"
      ],
      correctAnswer: 3,
      explanation: "The command php artisan serve starts Laravel's local development server, allowing developers to test their applications in a browser. Artisan is Laravel's built-in command-line tool. This command is intended for development, not as a substitute for a properly configured production server.",
      reference: "IT0049 Module 5 — Artisan Commands; Laravel Documentation: Artisan Console"
    },
    {
      id: "q3",
      type: "multiple_choice",
      question: "Which folder commonly stores Laravel Blade view files?",
      options: [
        "app/Controllers",
        "routes/views",
        "resources/views",
        "public/controllers"
      ],
      correctAnswer: 2,
      explanation: "Laravel's default directory for Blade templates is resources/views. These templates contain the presentation structure rendered into an HTTP response. Controllers are normally stored under app/Http/Controllers, while routes are defined separately. Keeping views in resources/views helps maintain separation of concerns.",
      reference: "IT0049 Module 5 — Laravel Folder Structure; Laravel Documentation: Views"
    },
    {
      id: "q4",
      type: "multiple_choice",
      display: "dropdown",
      question: "Matching type. Match the term with the correct description.\n\nArtisan",
      options: [
        "Laravel command-line tool",
        "Common location for web routes",
        "Stores environment-specific settings",
        "Laravel templating engine"
      ],
      correctAnswer: 0,
      explanation: "Artisan is Laravel's built-in command-line interface. It provides commands for development tasks such as running the local server with php artisan serve, generating controllers with php artisan make:controller, and managing database migrations. Artisan is not the view engine or an environment configuration file.",
      reference: "IT0049 Module 5 — Artisan; Laravel Documentation: Artisan Console"
    },
    {
      id: "q5",
      type: "true_false",
      question: "Laravel's .env file is used for environment-specific settings.",
      correctAnswer: true,
      explanation: "Laravel uses the .env file to store environment-specific configuration values. These may include database credentials, application environment settings, and service configuration. Different environments can use different values without changing application source code. Sensitive values should be kept out of public access and source-control commits.",
      reference: "IT0049 Module 5 — Laravel Environment Configuration; Laravel Documentation: Configuration"
    },
    {
      id: "q6",
      type: "multiple_choice",
      display: "dropdown",
      question: "Matching type. Match the term with the correct description.\n\nroutes/web.php",
      options: [
        "Laravel command-line tool",
        "Common location for web routes",
        "Stores environment-specific settings",
        "Laravel templating engine"
      ],
      correctAnswer: 1,
      explanation: "The routes/web.php file is the conventional location for defining Laravel's web routes. A route maps an incoming URL and HTTP method to a handler, such as a controller method or closure. For example, Route::get('/welcome', [PageController::class, 'welcome']) routes a GET request to the welcome method of PageController.",
      reference: "IT0049 Module 5 — Laravel Routing; Laravel Documentation: Basic Routing"
    },
    {
      id: "q7",
      type: "multiple_choice",
      question: "What is the primary purpose of the .env file in Laravel?",
      options: [
        "To list every Blade directive.",
        "To replace composer.json.",
        "To store environment-specific configuration values.",
        "To hold controller source code."
      ],
      correctAnswer: 2,
      explanation: "The .env file holds configuration values that may change between development, testing, and production, such as database connection details and application settings. It does not replace composer.json, which manages project dependencies, and it does not contain Blade directives or controller classes.",
      reference: "IT0049 Module 5 — Environment Variables; Laravel Documentation: Configuration"
    },
    {
      id: "q8",
      type: "multiple_choice",
      question: "A route should display a welcome page using a controller method. Which route shape is appropriate?",
      options: [
        "Route::get('/welcome', [PageController::class, 'welcome']);",
        "Blade::get('/welcome');",
        "Controller::route('welcome');",
        "Route::model('/welcome', 'welcome');"
      ],
      correctAnswer: 0,
      explanation: "Route::get() creates a route that responds to an HTTP GET request. The URL '/welcome' is mapped to the welcome method of PageController using [PageController::class, 'welcome']. The controller method can then return a Blade view. Blade::get() and Controller::route() are not standard Laravel route declarations.",
      reference: "IT0049 Module 5 — Laravel Routes and Controllers; Laravel Documentation: Controller Routing"
    },
    {
      id: "q9",
      type: "true_false",
      question: "Blade files are usually stored in resources/views.",
      correctAnswer: true,
      explanation: "Laravel Blade templates are normally located in resources/views and use the .blade.php extension. A template saved at resources/views/pages/about.blade.php can typically be loaded through view('pages.about'). The dot notation represents directories within the views folder.",
      reference: "IT0049 Module 5 — Blade Views; Laravel Documentation: Views"
    },
    {
      id: "q10",
      type: "multiple_choice",
      question: "What is Blade?",
      options: [
        "A route placeholder.",
        "A database migration tool only.",
        "A password hashing package.",
        "Laravel's templating engine for views."
      ],
      correctAnswer: 3,
      explanation: "Blade is Laravel's templating engine for building HTML views. It supports escaped output using double curly braces, conditional directives such as @if, loops such as @foreach, and reusable layouts or components. Blade handles presentation, while routes and controllers handle requests and application behavior.",
      reference: "IT0049 Module 5 — Blade Templates; Laravel Documentation: Blade"
    },
    {
      id: "q11",
      type: "multiple_choice",
      question: "A student places controller files inside public so they are easy to find. What is the issue?",
      options: [
        "Artisan will convert them automatically.",
        "Application source should remain outside the public web root.",
        "Blade cannot call controllers unless public.",
        "Laravel requires all controllers in public."
      ],
      correctAnswer: 1,
      explanation: "Laravel's public directory is intended to expose only the application's front controller and publicly accessible assets. Application classes, including controllers, should remain in the app directory outside the web-accessible root. This reduces the risk of exposing implementation files or sensitive application information. Artisan does not automatically convert misplaced controllers.",
      reference: "IT0049 Module 5 — Laravel Directory Structure and Security; Laravel Documentation: Directory Structure"
    },
    {
      id: "q12",
      type: "multiple_choice",
      question: "A route returns view('pages.about'), but the file is saved as resources/views/about.blade.php. What is the likely problem?",
      options: [
        "The .env file is missing a view name.",
        "The view path and folder structure do not match.",
        "The route must use POST.",
        "Blade cannot show static pages."
      ],
      correctAnswer: 1,
      explanation: "Laravel resolves view names relative to resources/views. The expression view('pages.about') normally refers to resources/views/pages/about.blade.php, but the actual file is stored at resources/views/about.blade.php. To fix the mismatch, either call view('about') or move the template into resources/views/pages/about.blade.php. The HTTP method and .env file are not the cause.",
      reference: "IT0049 Module 5 — Blade View Paths; Laravel Documentation: Creating and Rendering Views"
    },
    {
      id: "q13",
      type: "multiple_choice",
      question: "Which Laravel folder contains application classes such as controllers and models?",
      options: [
        "storage/logs only",
        "app",
        "public",
        "vendor/bin"
      ],
      correctAnswer: 1,
      explanation: "Laravel's app directory contains the application's main PHP classes. Controllers are commonly located in app/Http/Controllers and Eloquent models in app/Models. The public directory contains the web entry point and public assets, while vendor contains third-party dependencies. The screenshot repeats this question, but it is included only once in this quiz.",
      reference: "IT0049 Module 5 — Laravel Directory Structure; Laravel Documentation: The App Directory"
    },
    {
      id: "q14",
      type: "identification",
      question: "What file commonly stores Laravel environment settings?",
      correctAnswer: ".env",
      explanation: "Laravel commonly uses a .env file in the project root to configure environment-dependent settings such as database credentials, application mode, and service keys. Application configuration files read these values through Laravel's environment configuration system. The file should not be publicly exposed.",
      reference: "IT0049 Module 5 — Laravel Environment Configuration; Laravel Documentation: Configuration"
    },
    {
      id: "q15",
      type: "multiple_choice",
      question: "A developer changes .env but Laravel still uses old configuration values. What might be needed in some situations?",
      options: [
        "Clear cached configuration.",
        "Rename every controller.",
        "Delete the routes folder.",
        "Move views into public."
      ],
      correctAnswer: 0,
      explanation: "Laravel can cache resolved application configuration for efficiency. If the cached configuration is still being used after changing .env, the application may continue showing old values. Running php artisan config:clear removes the cached configuration so the updated settings can take effect. Renaming controllers or moving views does not resolve configuration caching.",
      reference: "IT0049 Module 5 — Laravel Configuration; Laravel Documentation: Configuration Caching"
    },
    {
      id: "q16",
      type: "multiple_choice",
      question: "Which practice makes a Laravel demo easier for students to trace?",
      options: [
        "Use random class names unrelated to pages.",
        "Put all code into one Blade file.",
        "Use named files, simple routes, and small controller methods connected to visible Blade output.",
        "Avoid showing the route file."
      ],
      correctAnswer: 2,
      explanation: "Clear file names, simple routes, and focused controller methods make it easier to trace how a request reaches a controller and produces a Blade view. This demonstrates Laravel's separation of responsibilities and helps students understand debugging and navigation through the project. Hiding routes or combining everything into one template obscures the application flow.",
      reference: "IT0049 Module 5 — Laravel MVC Workflow and Project Organization"
    },
    {
      id: "q17",
      type: "multiple_choice",
      display: "dropdown",
      question: "Matching type. Match the term with the correct description.\n\n.env",
      options: [
        "Laravel command-line tool",
        "Common location for web routes",
        "Stores environment-specific settings",
        "Laravel templating engine"
      ],
      correctAnswer: 2,
      explanation: "The .env file contains environment-specific configuration values, including settings that differ between local development and production. Laravel uses these values through its configuration system. This is different from routes/web.php, which defines routes, Artisan, which runs development commands, and Blade, which renders views.",
      reference: "IT0049 Module 5 — Environment Configuration; Laravel Documentation: Configuration"
    },
    {
      id: "q18",
      type: "multiple_choice",
      question: "Which comparison between CodeIgniter and Laravel is accurate for beginners?",
      options: [
        "CodeIgniter has no routes.",
        "Laravel cannot use controllers.",
        "Both can use MVC-like organization, routes, controllers, and views.",
        "Only Laravel can render HTML."
      ],
      correctAnswer: 2,
      explanation: "Both CodeIgniter and Laravel provide tools for routing HTTP requests, organizing controller actions, managing application data, and rendering views. Their APIs and directory structures differ, but they share the broad principles of MVC-style organization. For example, CodeIgniter commonly uses app/Config/Routes.php, while Laravel commonly uses routes/web.php.",
      reference: "IT0049 Modules 1–5 — CodeIgniter and Laravel Comparison"
    },
    {
      id: "q19",
      type: "true_false",
      question: "Blade's {{ }} syntax outputs escaped content.",
      correctAnswer: true,
      explanation: "Blade's double curly braces escape output through Laravel's HTML-escaping mechanism. For example, {{ $name }} safely displays ordinary text while encoding HTML-sensitive characters, which helps prevent cross-site scripting when displaying untrusted values. Blade's {!! $value !!} syntax instead produces unescaped output and should be used only with trusted content.",
      reference: "IT0049 Module 5 — Blade Escaping; Laravel Documentation: Displaying Data"
    },
    {
      id: "q20",
      type: "multiple_choice",
      display: "dropdown",
      question: "Matching type. Match the term with the correct description.\n\nBlade",
      options: [
        "Laravel command-line tool",
        "Common location for web routes",
        "Stores environment-specific settings",
        "Laravel templating engine"
      ],
      correctAnswer: 3,
      explanation: "Blade is Laravel's built-in templating engine, used for building views with reusable structures, HTML output, conditional directives, loops, and components. Its templates generally live in resources/views and use the .blade.php extension. It is distinct from Artisan, routes/web.php, and .env.",
      reference: "IT0049 Module 5 — Blade Templates; Laravel Documentation: Blade"
    }
  ]
});
