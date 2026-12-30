describe("Saved trips on a phone", () => {
  it("opens a previous plan and resets the workspace without overflowing", () => {
    cy.viewport(390, 844);
    cy.intercept("GET", "**/api/history", {
      body: {
        success: true,
        history: [
          {
            _id: "past",
            userQuery: "Tokyo in spring",
            createdAt: "2026-04-01",
            finalResponse:
              "## First morning\nExplore Ueno.\n\n|Fare|Hotel|\n|---|---|\n|100|200|",
          },
        ],
      },
    });
    cy.visit("/", {
      onBeforeLoad(win) {
        win.localStorage.setItem("travel_user_token", "test");
        win.localStorage.setItem(
          "travel_user",
          JSON.stringify({ username: "a".repeat(55) }),
        );
      },
    });
    cy.get(".mobile-history").click();
    cy.contains(".saved button", "Tokyo in spring").click();
    cy.get(".final-card").should("contain.text", "Explore Ueno.");
    cy.get(".final-card table").should("contain.text", "Hotel");
    cy.get(".btn-download").should("be.visible");
    cy.document().then((d) =>
      expect(d.documentElement.scrollWidth).to.equal(
        d.documentElement.clientWidth,
      ),
    );
    cy.get('[aria-label="New trip"]').click();
    cy.get(".result").should("not.exist");
    cy.get(".query-textarea").should("have.value", "");
  });
});
