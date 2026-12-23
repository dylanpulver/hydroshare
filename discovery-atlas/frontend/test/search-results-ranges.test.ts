import { describe, expect, it } from "vitest";
import { reactive } from "vue";
import SearchResults from "@/models/search-results.model";
import { INITIAL_RANGE, MIN_YEAR } from "@/constants";

describe("search result date ranges", () => {
  it("are independent of each other and of INITIAL_RANGE", () => {
    const state = reactive(SearchResults.state());

    // In-place edit, as the Start field of cd-range-input does
    state.creationDate[0] = MIN_YEAR + 1;

    expect(state.publicationYear[0]).toBe(MIN_YEAR);
    expect(state.dataCoverage[0]).toBe(MIN_YEAR);
    expect(INITIAL_RANGE[0]).toBe(MIN_YEAR);
  });
});
