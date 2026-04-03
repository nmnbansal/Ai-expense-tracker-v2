export const Strings = {
  appName: "TrackWise AI",
  splash: {
    title: "ExpenseAI"
  },
  login: {
    title: "Welcome back! Please login to your account",
    emailLabel: "Email Address",
    emailPlaceholder: "you@example.com",
    passwordLabel: "Password",
    passwordPlaceholder: "Enter your password",
    button: "Login",
    demo: "Demo: Use any email and password to login",
    noAccount: "Don't have an account?",
    signupLink: "Sign up here"
  },
  signup: {
    title: "Create your account to get started",
    fullNameLabel: "Full Name",
    fullNamePlaceholder: "John Doe",
    emailLabel: "Email Address",
    emailPlaceholder: "you@example.com",
    passwordLabel: "Password",
    passwordPlaceholder: "At least 6 characters",
    confirmPasswordLabel: "Confirm Password",
    confirmPasswordPlaceholder: "Re-enter your password",
    button: "Sign Up",
    haveAccount: "Already have an account?",
    loginLink: "Login here"
  },
  home: {
    greetingPrefix: "Good Morning",
    subtitle: "Track your expenses effortlessly",
    totalExpenses: "Total Expenses",
    recentExpenses: "Recent Expenses",
    emptyTitle: "No expenses yet",
    emptySubtitle: "Click the + button to add your first expense",
    addExpense: "Add Expense",
    addPlaceholder: "e.g. Spent 500 on groceries at BigBazaar"
  },
  profile: {
    title: "Profile",
    userType: "TrackWise AI User",
    accountStats: "Account Statistics",
    totalExpenses: "Total Expenses",
    thisMonth: "This Month",
    signOut: "Sign Out",
    appVersion: "TrackWise AI v1.0.0",
    appTagline: "Smart Expense Tracking"
  },
  common: {
    loading: "Please wait...",
    deleteExpenseTitle: "Delete expense",
    deleteExpenseMessage: "Are you sure you want to delete this expense?",
    cancel: "Cancel",
    delete: "Delete"
  }
} as const;
