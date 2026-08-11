// Problem 3 —Trending Hashtag Counter

const countHashtags = caption => typeof caption !== "string" ? "Invalid" : caption.split(" ").filter(word => word.startsWith("#")).reduce(
  (result, tag) => ({
    hashtagCount: result.hashtagCount + 1,
    longestTag:
      tag.slice(1).length > result.longestTag.length ? tag.slice(1) : result.longestTag
  }),
  { hashtagCount: 0, longestTag: "" }
);
