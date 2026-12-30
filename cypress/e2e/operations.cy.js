describe("Travel operations pilot", () => {
  it("maps historical trips and reopens an approved request after a delay", () => {
    const user = { username: "pilot", _id: "owner" };
    const office = {
      _id: "one",
      name: "Pilot",
      rules: { nightly: 3000, threshold: 25000, pages: [], version: 1 },
      members: [{ name: "pilot", role: "admin" }],
      trips: [],
      mode: "automated",
      log: [],
    };
    cy.intercept("GET", "**/api/history*", { success: true, history: [] });
    cy.intercept("GET", "**/api/ops", []);
    cy.intercept("POST", "**/api/ops", { body: office });
    cy.intercept("POST", "**/api/ops/one/replay", (req) => {
      expect(req.body.rows[0]).to.include({
        destination: "Pune",
        nightly: "3000",
        fare: "19000",
      });
      req.reply({
        version: 1,
        valid: 5,
        review: 2,
        matches: 4,
        compared: 5,
        excess: 4500,
        results: [],
      });
    });
    const trip = {
      id: "1",
      destination: "Pune",
      nightly: 2800,
      nights: 2,
      fare: 12000,
      total: 17600,
      status: "approved",
      traveler: "pilot",
      flags: [],
      history: [],
    };
    cy.intercept("POST", "**/api/ops/one/trips", {
      body: { ...office, trips: [trip] },
    });
    cy.intercept("POST", "**/api/ops/one/disruption", {
      body: {
        ...office,
        trips: [
          {
            ...trip,
            nights: 3,
            total: 20400,
            status: "pending",
            incident: "Overnight delay",
            history: [trip],
          },
        ],
      },
    });
    cy.visit("/", {
      onBeforeLoad(win) {
        win.localStorage.setItem("travel_user", JSON.stringify(user));
      },
    });
    cy.contains("Travel operations").click();
    cy.get(".ops fieldset:not([disabled]) input[name=name]").type("Pilot");
    cy.contains("Create workspace").click();
    cy.contains("Shadow pilot").click();
    cy.contains("Load sample").click();
    cy.contains("Run evaluation").click();
    cy.contains("5 valid · 2 flagged");
    cy.contains("Requests").click();
    cy.get(".ops input[name=destination]").type("Pune");
    cy.contains("Submit request").click();
    cy.contains("Simulate delay").click();
    cy.contains("Previous estimate ₹17,600");
    cy.contains("Pune · ₹20,400");
  });
});
