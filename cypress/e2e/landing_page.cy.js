describe("Trip discovery", () => {
  beforeEach(() => cy.visit("/"));
  it("keeps the trip idea across sign-in", () => {
    const headers = {
      "access-control-allow-origin": "*",
      "access-control-allow-headers": "content-type,authorization",
      "access-control-allow-methods": "GET,POST",
    };
    cy.intercept("OPTIONS", "**/api/**", { statusCode: 204, headers });
    cy.intercept("POST", "**/api/auth/login", {
      headers,
      body: { success: true, user: { username: "traveller", token: "demo" } },
    }).as("login");
    cy.intercept("GET", "**/api/history", {
      body: { success: true, history: [] },
    });
    cy.get(".prompt input").type("3 nights in Goa");
    cy.get(".btn-hero-primary").click();
    cy.get("#identity").type("traveller");
    cy.get("#password").type("demo");
    cy.get(".btn-auth-submit").click();
    cy.wait("@login");
    cy.get(".auth-error").should("not.exist");
    cy.get(".query-textarea").should("have.value", "3 nights in Goa");
  });
  it("cycles scenes and destination cards", () => {
    cy.get('[aria-label="Next scene"]').click();
    cy.get(".location").should("contain", "Tokyo");
    cy.get('[aria-label="Next destinations"]').click();
    cy.get(".dest-card").first().should("contain", "Rome").click();
    cy.get(".modal-overlay").should("be.visible");
    cy.get("#identity").type("{esc}");
    cy.get(".modal-overlay").should("not.exist");
  });
  it("fits a narrow viewport and exposes mobile navigation", () => {
    cy.viewport(360, 800);
    cy.get(".menu").click();
    cy.get(".links a").first().click();
    cy.get(".feature-grid article").should("have.length", 4);
    cy.document().then((d) =>
      expect(d.documentElement.scrollWidth).to.equal(
        d.documentElement.clientWidth,
      ),
    );
  });
  it("opens sign-in for team workspaces", () => {
    cy.get("#business button").click();
    cy.get(".modal-header").should("contain", "Welcome Back");
  });
});
