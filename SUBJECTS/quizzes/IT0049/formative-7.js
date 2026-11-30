
window.PandoraQuizzes.register({
  id: "IT0049-M07-F07",
  subject: "IT0049",
  module: 7,
  assessmentGroup: "assessment-4",
  coverage: [7],
  title: "Formative Assessment 7",
  kind: "formative",
  version: 1,
  description: "Laravel forms, validation, Form Requests, CSRF protection, Blade directives, old input, HTTP method spoofing, file uploads, and public disk storage.",
  createdAt: "2026-11-30T21:19:00+08:00",
  showOnHome: true,
  questions: [
    {
      id: "q001",
      type: "true_false",
      question: "The image validation rule is useful for uploads that should be images.",
      correctAnswer: true,
      explanation: "Laravel's image validation rule checks whether an uploaded file is a supported image. It helps reject inappropriate file types and can be combined with file size restrictions for safer uploads.",
      reference: "IT0049 Module 7 — File Upload Validation; https://laravel.com/docs/12.x/validation#rule-image"
    },
    {
      id: "q002",
      type: "multiple_choice",
      question: "What is a Form Request class useful for?",
      options: [
        "Sending email without configuration.",
        "Moving longer validation rules out of the controller.",
        "Creating session data automatically.",
        "Replacing every Blade file."
      ],
      correctAnswer: 1,
      explanation: "A Form Request is a dedicated Laravel request class that encapsulates validation and authorization logic. It allows controllers to remain focused on application behavior instead of containing lengthy validation rules.",
      reference: "IT0049 Module 7 — Form Request Validation; https://laravel.com/docs/12.x/validation#form-request-validation"
    },
    {
      id: "q003",
      type: "identification",
      question: "What Blade directive adds CSRF protection to forms?",
      correctAnswer: "@csrf",
      explanation: "The @csrf Blade directive generates a hidden input containing the session's CSRF token. Laravel verifies the token for protected state-changing web requests to help prevent cross-site request forgery.",
      reference: "IT0049 Module 7 — CSRF Protection; https://laravel.com/docs/12.x/blade#csrf-field"
    },
    {
      id: "q004",
      type: "multiple_choice",
      question: "Which Blade directive displays logic only when a specific field has a validation error?",
      options: [
        "@failed('field')",
        "@error('field')",
        "@showError",
        "@invalidOnly"
      ],
      correctAnswer: 1,
      explanation: "The @error('field') directive conditionally renders content when the specified field has a validation error. Inside the directive, the $message variable provides the corresponding validation error message. The block ends with @enderror.",
      reference: "IT0049 Module 7 — Blade Validation Errors; https://laravel.com/docs/12.x/blade#validation-errors"
    },
    {
      id: "q005",
      type: "multiple_choice",
      display: "dropdown",
      question: "Matching type. Match the term with the correct description.\n\nold()",
      options: [
        "Spoofs an HTTP verb for an update form",
        "Sends SMTP email immediately",
        "Adds CSRF protection to a form",
        "Creates an Eloquent seeder automatically",
        "Restores previous form input",
        "Exposes public disk files through /storage"
      ],
      correctAnswer: 4,
      explanation: "The old() helper retrieves input previously flashed to the session. It is commonly used to repopulate form fields after unsuccessful validation so users do not need to re-enter their previous values.",
      reference: "IT0049 Module 7 — Old Form Input; https://laravel.com/docs/12.x/requests#old-input"
    },
    {
      id: "q006",
      type: "true_false",
      question: "$request->validate() redirects back with errors when validation fails in typical web requests.",
      correctAnswer: true,
      explanation: "When validation fails during a traditional web request, Laravel automatically generates a redirect to the previous page and flashes validation errors and input to the session. Requests expecting JSON instead receive a validation error response, normally with HTTP status 422.",
      reference: "IT0049 Module 7 — Automatic Validation Responses; https://laravel.com/docs/12.x/validation"
    },
    {
      id: "q008",
      type: "multiple_choice",
      question: "Which Blade directive should be included in a POST form to protect against CSRF attacks?",
      options: [
        "@postonly",
        "@csrf",
        "@safeform",
        "@tokenless"
      ],
      correctAnswer: 1,
      explanation: "The @csrf directive inserts the hidden CSRF token field into a Blade form. Laravel's CSRF protection middleware uses this token to verify protected web requests.",
      reference: "IT0049 Module 7 — CSRF Protection; https://laravel.com/docs/12.x/csrf"
    },
    {
      id: "q009",
      type: "multiple_choice",
      question: "A controller stores an uploaded avatar path in the database. What should the view use to display it from public storage?",
      options: [
        "env('avatar')",
        "route('avatar.raw') only",
        "csrf_field($avatar)",
        "asset('storage/'.$user->avatar)"
      ],
      correctAnswer: 3,
      explanation: "The asset() helper generates a URL for a publicly accessible resource. If the avatar path is relative to Laravel's public disk, asset('storage/'.$user->avatar) creates the corresponding public URL. This assumes the public storage symbolic link has been created.",
      reference: "IT0049 Module 7 — Displaying Public Uploads; https://laravel.com/docs/12.x/filesystem#the-public-disk"
    },
    {
      id: "q010",
      type: "multiple_choice",
      display: "dropdown",
      question: "Matching type. Match the term with the correct description.\n\n@csrf",
      options: [
        "Spoofs an HTTP verb for an update form",
        "Sends SMTP email immediately",
        "Adds CSRF protection to a form",
        "Creates an Eloquent seeder automatically",
        "Restores previous form input",
        "Exposes public disk files through /storage"
      ],
      correctAnswer: 2,
      explanation: "The @csrf Blade directive adds a hidden token field that Laravel uses for CSRF protection. It should be included in traditional Blade forms submitting protected state-changing requests.",
      reference: "IT0049 Module 7 — CSRF Protection; https://laravel.com/docs/12.x/blade#csrf-field"
    },
    {
      id: "q011",
      type: "multiple_choice",
      question: "What does old('title') help with in a Blade form?",
      options: [
        "Restoring previous input after validation fails.",
        "Creating a migration.",
        "Deleting old records.",
        "Encrypting the title field."
      ],
      correctAnswer: 0,
      explanation: "The old('title') helper retrieves the previously submitted value of the title field from flashed session input. Using value=\"{{ old('title') }}\" allows the form to preserve that value after a validation failure.",
      reference: "IT0049 Module 7 — Repopulating Forms; https://laravel.com/docs/12.x/requests#old-input"
    },
    {
      id: "q012",
      type: "multiple_choice",
      display: "dropdown",
      question: "Matching type. Match the term with the correct description.\n\n@method('PATCH')",
      options: [
        "Spoofs an HTTP verb for an update form",
        "Sends SMTP email immediately",
        "Adds CSRF protection to a form",
        "Creates an Eloquent seeder automatically",
        "Restores previous form input",
        "Exposes public disk files through /storage"
      ],
      correctAnswer: 0,
      explanation: "HTML forms normally support GET and POST methods. Laravel's @method('PATCH') directive generates a hidden _method field that allows a POST form to be interpreted as a PATCH request, commonly used for updating an existing resource.",
      reference: "IT0049 Module 7 — HTTP Method Spoofing; https://laravel.com/docs/12.x/blade#method-field"
    },
    {
      id: "q013",
      type: "multiple_choice",
      display: "dropdown",
      question: "Matching type. Match the term with the correct description.\n\nstorage:link",
      options: [
        "Spoofs an HTTP verb for an update form",
        "Sends SMTP email immediately",
        "Adds CSRF protection to a form",
        "Creates an Eloquent seeder automatically",
        "Restores previous form input",
        "Exposes public disk files through /storage"
      ],
      correctAnswer: 5,
      explanation: "The php artisan storage:link command creates the configured symbolic links. In a standard Laravel installation, it links public/storage to storage/app/public, allowing files stored on the public disk to be accessed through the application's public storage URL.",
      reference: "IT0049 Module 7 — Public Storage; https://laravel.com/docs/12.x/filesystem#the-public-disk"
    },
    {
      id: "q014",
      type: "multiple_choice",
      question: "A student saves uploaded images before validation. What is the best correction?",
      options: [
        "Place the file path inside @csrf.",
        "Use GET for the upload route.",
        "Validate type and size before storing the file.",
        "Store the file first to see if it is dangerous."
      ],
      correctAnswer: 2,
      explanation: "Uploaded files should undergo server-side validation before being persisted to application storage. Validating their content type and size helps reject unsupported or oversized files. Additional controls may include generated filenames, access restrictions, and malware scanning.",
      reference: "IT0049 Module 7 — Secure File Upload Validation; https://laravel.com/docs/12.x/validation#validating-files"
    },
    {
      id: "q015",
      type: "identification",
      question: "What validation rule confirms that an uploaded file is an image?",
      correctAnswer: "image",
      explanation: "The image validation rule checks whether a submitted file is a supported image format. It can be combined with other rules, such as required and max:2048, to enforce presence and file size limits.",
      reference: "IT0049 Module 7 — Image Validation; https://laravel.com/docs/12.x/validation#rule-image"
    },
    {
      id: "q016",
      type: "true_false",
      question: "storage:link exposes files from the public disk through a public storage path.",
      correctAnswer: true,
      explanation: "Under Laravel's standard local public disk configuration, the storage:link command links public/storage to storage/app/public. This makes intended public files accessible through URLs beginning with /storage.",
      reference: "IT0049 Module 7 — Public Disk Configuration; https://laravel.com/docs/12.x/filesystem#the-public-disk"
    },
    {
      id: "q017",
      type: "multiple_choice",
      question: "A Blade view uses @error('email'), but the validation rule is written for user_email. What should be checked?",
      options: [
        "Whether storage:link was run twice.",
        "Whether every route uses GET.",
        "Whether field names match across form input, validation, and error display.",
        "Whether the database has a public folder."
      ],
      correctAnswer: 2,
      explanation: "Validation errors are associated with specific field names. If validation uses user_email but the Blade template checks email, the corresponding error may not be displayed. The form input name, validation key, and @error directive must refer to the same field.",
      reference: "IT0049 Module 7 — Validation Error Display; https://laravel.com/docs/12.x/blade#validation-errors"
    },
    {
      id: "q018",
      type: "multiple_choice",
      question: "Which validation rule limits a file to about 2 MB?",
      options: [
        "file_max:2",
        "limit:2000mb",
        "size:2gb",
        "max:2048"
      ],
      correctAnswer: 3,
      explanation: "Laravel's numeric max validation rule measures uploaded file sizes in kilobytes. Therefore, max:2048 permits files up to approximately 2 MB, more precisely 2 MiB or 2,097,152 bytes.",
      reference: "IT0049 Module 7 — File Size Validation; https://laravel.com/docs/12.x/validation#rule-max"
    },
    {
      id: "q019",
      type: "multiple_choice",
      question: "What does php artisan storage:link do?",
      options: [
        "Installs Breeze.",
        "Creates a database migration.",
        "Creates a public link to files stored on the public disk.",
        "Starts the local server."
      ],
      correctAnswer: 2,
      explanation: "The storage:link Artisan command creates the configured symbolic links for file accessibility. Its default public storage link connects public/storage to storage/app/public. It does not install authentication packages, create migrations, or launch a development server.",
      reference: "IT0049 Module 7 — Artisan Storage Commands; https://laravel.com/docs/12.x/filesystem#the-public-disk"
    },
    {
      id: "q020",
      type: "multiple_choice",
      question: "Which call stores an uploaded file on Laravel's public disk?",
      options: [
        "$request->avatar->savePublicRoute();",
        "$file->moveToEnv('public');",
        "Storage::uploadBlade('avatar');",
        "$request->file('avatar')->store('avatars', 'public');"
      ],
      correctAnswer: 3,
      explanation: "The file('avatar') method retrieves the uploaded file from the request. Calling store('avatars', 'public') saves it inside the avatars directory on the configured public disk and returns its relative storage path, which can then be recorded in the database.",
      reference: "IT0049 Module 7 — Storing Uploaded Files; https://laravel.com/docs/12.x/filesystem#file-uploads"
    }
  ]
});
