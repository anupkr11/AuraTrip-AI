describe("AuraTrip AI - Landing Page E2E Tests", () => {
  beforeEach(() => {
    // Clear localStorage to ensure guest view
    cy.clearLocalStorage();
    cy.visit("/");
  });

  it("should render the Landing Page header, title, and CTA buttons", () => {
    cy.get(".navbar-logo").should("contain.text", "AuraTrip AI");
    cy.get(".landing-badge").should("contain.text", "AUTONOMOUS MULTI-AGENT MERN AI SYSTEM");
    cy.get(".landing-title").should("contain.text", "Plan Your Dream Trip in Seconds");
    cy.get(".btn-hero-primary").should("be.visible").and("contain.text", "Launch AI Travel Planner");
  });

  it("should display modern tech stack chips", () => {
    cy.get(".tech-banner").should("exist");
    cy.get(".tech-chips-row").within(() => {
      cy.contains("Groq LLaMA 3.3 70B").should("be.visible");
      cy.contains("LangGraph JS").should("be.visible");
      cy.contains("MongoDB Atlas").should("be.visible");
      cy.contains("React.js (Vite)").should("be.visible");
    });
  });

  it("should display 4-Agent Pipeline feature cards", () => {
    cy.get(".feature-grid").within(() => {
      cy.contains("1. Flight Search Agent").should("be.visible");
      cy.contains("2. Hotel Search Agent").should("be.visible");
      cy.contains("3. Itinerary Planner Agent").should("be.visible");
      cy.contains("4. Final Synthesis Agent").should("be.visible");
    });
  });

  it("should open Auth Modal when clicking Sign In / Launch button", () => {
    cy.get(".btn-hero-primary").first().click();
    cy.get(".modal-overlay").should("be.visible");
    cy.get(".modal-header").should("contain.text", "Welcome Back");
  });
});
