describe("채팅 앱 E2E 테스트", () => {
  beforeEach(() => {
    cy.visit("http://localhost:5173");
  });

  it("닉네임 입력 후 채팅방 목록이 조회된다", () => {
    cy.get("input").type("유요미");
    cy.get("button").click();
    cy.contains("일반 채팅").should("exist");
    cy.contains("자유 채팅").should("exist");
    cy.contains("공부 채팅").should("exist");
  });

  it("채팅방 입장 시 OPEN 상태가 된다", () => {
    cy.get("input").type("유요미");
    cy.get("button").click();
    cy.contains("일반 채팅").parent().find("button").click();
    cy.contains("OPEN").should("exist");
  });

  it("메시지를 전송하면 화면에 표시된다", () => {
    cy.get("input").type("유요미");
    cy.get("button").click();
    cy.contains("일반 채팅").parent().find("button").click();
    cy.contains("OPEN").should("exist");
    cy.get(".chat-input input").type("안녕하세요!");
    cy.get(".chat-input button").click();
    cy.contains("안녕하세요!").should("exist");
  });

  it("나가기 버튼 클릭 시 채팅방 목록으로 돌아간다", () => {
    cy.get("input").type("유요미");
    cy.get("button").click();
    cy.contains("일반 채팅").parent().find("button").click();
    cy.contains("← 나가기").click();
    cy.contains("채팅방 목록").should("exist");
  });
});