describe("Live local pilot", () => {
  it("registers, publishes a policy, evaluates and reopens a trip", () => {
    cy.intercept("POST", "**/api/auth/register", (req) => {
      if (new URL(req.url).origin !== "http://127.0.0.1:5319") req.destroy();
    });
    cy.visit("/");
    cy.get(".btn-signin").click();
    cy.contains(".auth-tab", "Register").click();
    cy.get(".auth-form input[type=text]").type("tester" + Date.now());
    cy.get(".auth-form input[type=email]").type(Date.now() + "@example.org");
    cy.get(".auth-form input[type=password]").type("local-pass-1234");
    cy.get(".auth-form").submit();
    cy.contains("Travel operations").click();
    cy.get(".ops fieldset:not([disabled]) input[name=name]").type("Atlas");
    cy.contains("Create workspace").click();
    cy.contains("Policy").click();
    cy.get("select[name=mode]").select("automated");
    cy.get("input[type=file]").selectFile({
      contents: Cypress.Buffer.from("Hotel cap 3000"),
      fileName: "policy.txt",
    });
    cy.contains("1 page");
    cy.contains("Publish policy").click();
    cy.contains("automated / policy v2");
    cy.get("input[name=question]").type("Hotel");
    cy.contains("button", "Search").click();
    cy.contains("Page 1 · Hotel cap 3000");
    cy.contains("Shadow pilot").click();
    cy.contains("Load sample").click();
    cy.contains("Run evaluation").click();
    cy.contains("5 valid · 2 flagged");
    cy.contains("Requests").click();
    cy.get("input[name=destination]").type("Pune");
    cy.contains("Submit request").click();
    cy.contains("Simulate delay").click();
    cy.contains("Previous estimate ₹17,600");
    cy.contains("Refresh").click();
    cy.contains("Pune · ₹20,400");
  });
});
