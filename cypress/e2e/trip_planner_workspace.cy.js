describe("AuraTrip AI - Workspace & Trip Planner E2E Tests", () => {
  beforeEach(() => {
    cy.intercept("GET", "**/api/history", {body:{success:true,history:[]}});
    // Inject authenticated user into localStorage before loading page
    cy.visit("/", {
      onBeforeLoad(win) {
        win.localStorage.setItem("travel_user_token", "cypress-mock-token");
        win.localStorage.setItem(
          "travel_user",
          JSON.stringify({ username: "Anup_user", email: "anup@example.com" })
        );
      },
    });
  });

  it("should render the workspace, sidebar, quick destinations, and trip form", () => {
    cy.get(".sidebar").should("be.visible");
    cy.get(".sidebar-input").should("have.value", "Anup_user");
    cy.get(".hero-title").should("contain.text", "AI Travel Booking System");
    cy.get(".dest-row").should("exist");
    cy.get(".query-textarea").should("exist");
    cy.get(".btn-generate").should("be.visible");
  });

  it("should populate query input when clicking quick destination pill", () => {
    cy.get(".quick-pill-btn").contains("7-day Japan under ₹2L").click();
    cy.get(".query-textarea").should("have.value", "7-day Japan under ₹2L");
  });

  it("should log out and return to landing page when clicking Sign Out", () => {
    cy.get(".btn-logout").click();
    cy.get(".landing-wrapper").should("be.visible");
    cy.get(".sidebar").should("not.exist");
  });
});
