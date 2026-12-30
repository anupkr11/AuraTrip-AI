describe("Trip currencies", () => {
  it("defaults to INR, converts saved prices and remembers the choice", () => {
    cy.intercept("GET", "**/api/history", {
      body: {
        success: true,
        history: [
          {
            _id: "paris",
            userQuery: "Paris",
            finalResponse: "Hotel €100",
            createdAt: "2026-01-01",
          },
        ],
      },
    });
    cy.intercept("GET", "**/api/rates", {
      body: { rates: { EUR: 1, USD: 1.1, INR: 100 }, date: "2026-01-01" },
    });
    cy.visit("/", {
      onBeforeLoad(win) {
        win.localStorage.setItem("travel_user_token", "test");
        win.localStorage.setItem(
          "travel_user",
          JSON.stringify({ username: "pilot" }),
        );
      },
    });
    cy.get(".input-card select").should("have.value", "INR");
    cy.get(".saved button").click();
    cy.get(".final-card").should("contain", "₹10,000");
    cy.get(".result select").select("USD");
    cy.get(".final-card").should("contain", "$110");
    cy.get(".input-card select").should("have.value", "USD");
    cy.reload();
    cy.get(".input-card select").should("have.value", "USD");
  });
});
