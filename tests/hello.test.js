/**
 * @jest-environment node
 */
import { GET } from "../app/api/hello/route";

describe("GET /api/hello", () => {
  test("returns status 200 and a JSON message", async () => {
    const response = await GET();
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data).toEqual({ message: "Hello from Next.js API!" });
  });
});
