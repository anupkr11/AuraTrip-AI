describe("AuraTrip AI - Auth Modal E2E Tests", () => {
  beforeEach(() => {
    cy.intercept("GET", "**/api/history", {body:{success:true,history:[]}});
    cy.clearLocalStorage();
    cy.visit("/");
    cy.get(".btn-signin").click();
  });

  it("should toggle between Sign In and Register tabs", () => {
    cy.get(".auth-tab").contains("Register").click();
    cy.get(".modal-header h2").should("have.text", "Create Account");
    cy.get("label").contains("Username").should("be.visible");

    cy.get(".auth-tab").contains("Sign In").click();
    cy.get(".modal-header h2").should("have.text", "Welcome Back");
  });

  it("should close Auth Modal on close button click", () => {
    cy.get(".modal-close").click();
    cy.get(".modal-overlay").should("not.exist");
  });

  it("should allow guest user session or simulated login", () => {
    cy.window().then((win) => {
      win.localStorage.setItem("travel_user_token", "fake-cypress-jwt-token");
      win.localStorage.setItem(
        "travel_user",
        JSON.stringify({ username: "Anup_user", email: "anup@example.com" })
      );
    });

    cy.reload();
    cy.get(".user-name").should("contain.text", "Anup_user");
    cy.get(".sidebar").should("be.visible");
  });
});
