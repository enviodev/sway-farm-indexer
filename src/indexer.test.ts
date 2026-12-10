import { describe, it } from "vitest";
import { createTestIndexer, TestHelpers } from "envio";
const { Addresses } = TestHelpers;

const player = Addresses.defaultAddress;
const address = { case: "Address" as const, payload: { bits: player } };

describe("SwayFarm leaderboard", () => {
  it("NewPlayer creates a Player with the initial values", async (t) => {
    const indexer = createTestIndexer();

    await indexer.process({
      chains: {
        0: {
          simulate: [
            { contract: "SwayFarm", event: "NewPlayer", params: { address } },
          ],
        },
      },
    });

    t.expect(await indexer.Player.getOrThrow(player)).toEqual({
      id: player,
      farmingSkill: 1n,
      totalValueSold: 0n,
      chainId: 0,
    });
  });

  it("LevelUp and SellItem overwrite the Player with the latest player_info", async (t) => {
    const indexer = createTestIndexer();

    await indexer.process({
      chains: {
        0: {
          simulate: [
            { contract: "SwayFarm", event: "NewPlayer", params: { address } },
            {
              contract: "SwayFarm",
              event: "LevelUp",
              params: {
                address,
                player_info: { farming_skill: 2n, total_value_sold: 0n },
              },
            },
            {
              contract: "SwayFarm",
              event: "SellItem",
              params: {
                address,
                food_type: { case: "Tomatoes", payload: undefined },
                amount_sold: 5n,
                value_sold: 50n,
                player_info: { farming_skill: 2n, total_value_sold: 50n },
              },
            },
          ],
        },
      },
    });

    const players = await indexer.Player.getAll();
    t.expect(players).toHaveLength(1);
    t.expect(players[0]).toEqual({
      id: player,
      farmingSkill: 2n,
      totalValueSold: 50n,
      chainId: 0,
    });
  });
});
