// 20关关卡数据 - 经典Vita机制
// tileId: 1-9万, 11-19条, 21-29筒, 31-34风牌(东南西北), 41-43箭牌(中发白)
// layout: {row, col, layer}
//   layer=0 底层, layer越大越靠上
//   同层同行相邻col(差1)的牌互相夹住
//   上层牌(同row/col)压住下层牌

const LEVELS = [];

// ─────────────────────────────────────────────
// 工具：生成配对牌组（保证偶数张，数量=pairCount*2）
// ─────────────────────────────────────────────
function makePairs(ids, pairCount) {
  const arr = [];
  for (let i = 0; i < pairCount; i++) {
    const id = ids[i % ids.length];
    arr.push(id, id);
  }
  return arr;
}

// 生成矩形区域坐标（单层）
function rect(r0, c0, rows, cols, layer) {
  const out = [];
  for (let r = r0; r < r0 + rows; r++)
    for (let c = c0; c < c0 + cols; c++)
      out.push({ row: r, col: c, layer });
  return out;
}

// 所有牌型池
const ALL_IDS = [1,2,3,4,5,6,7,8,9, 11,12,13,14,15,16,17,18,19, 21,22,23,24,25,26,27,28,29, 31,32,33,34, 41,42,43];

// ─────────────────────────────────────────────
// 关卡 1：单层 4×4，16张，入门关（每行4格，两端可点击）
// ─────────────────────────────────────────────
(function(){
  const layout = rect(0, 0, 4, 4, 0); // 16格，每行4张，两端各1张可用
  LEVELS.push({ id:1, tiles: makePairs([1,2,3,4,5,6,7,8], 8), layout });
})();

// ─────────────────────────────────────────────
// 关卡 2：单层 4×6，24张，稍长的行
// ─────────────────────────────────────────────
(function(){
  const layout = rect(0, 0, 4, 6, 0); // 24格
  LEVELS.push({ id:2, tiles: makePairs([1,2,3,4,5,6,7,8,11,12,13,14], 12), layout });
})();

// ─────────────────────────────────────────────
// 关卡 3：单层十字形，28张
// ─────────────────────────────────────────────
(function(){
  const layout = [
    // 横条 row1-2, col0-7（8列）
    ...rect(1, 0, 2, 8, 0),  // 16格
    // 竖条 row0,row3, col2-5（4列）
    {row:0,col:2,layer:0},{row:0,col:3,layer:0},{row:0,col:4,layer:0},{row:0,col:5,layer:0},
    {row:3,col:2,layer:0},{row:3,col:3,layer:0},{row:3,col:4,layer:0},{row:3,col:5,layer:0},
    // 再加4格
    {row:0,col:1,layer:0},{row:0,col:6,layer:0},
    {row:3,col:1,layer:0},{row:3,col:6,layer:0},
  ]; // 28格
  LEVELS.push({ id:3, tiles: makePairs([1,2,3,4,5,6,7,8,11,12,13,14], 14), layout });
})();

// ─────────────────────────────────────────────
// 关卡 4：单层菱形，32张
// ─────────────────────────────────────────────
(function(){
  const layout = [
    {row:0,col:3,layer:0},{row:0,col:4,layer:0},
    {row:1,col:2,layer:0},{row:1,col:3,layer:0},{row:1,col:4,layer:0},{row:1,col:5,layer:0},
    {row:2,col:1,layer:0},{row:2,col:2,layer:0},{row:2,col:3,layer:0},{row:2,col:4,layer:0},{row:2,col:5,layer:0},{row:2,col:6,layer:0},
    {row:3,col:0,layer:0},{row:3,col:1,layer:0},{row:3,col:2,layer:0},{row:3,col:3,layer:0},{row:3,col:4,layer:0},{row:3,col:5,layer:0},{row:3,col:6,layer:0},{row:3,col:7,layer:0},
    {row:4,col:1,layer:0},{row:4,col:2,layer:0},{row:4,col:3,layer:0},{row:4,col:4,layer:0},{row:4,col:5,layer:0},{row:4,col:6,layer:0},
    {row:5,col:2,layer:0},{row:5,col:3,layer:0},{row:5,col:4,layer:0},{row:5,col:5,layer:0},
    {row:6,col:3,layer:0},{row:6,col:4,layer:0},
  ]; // 32格
  LEVELS.push({ id:4, tiles: makePairs([1,2,3,4,5,6,7,8,11,12,13,14,21,22,23,24], 16), layout });
})();

// ─────────────────────────────────────────────
// 关卡 5：单层城堡形，36张
// ─────────────────────────────────────────────
(function(){
  const layout = [
    ...rect(0, 0, 1, 8, 0),  // 顶边 8格
    ...rect(4, 0, 1, 8, 0),  // 底边 8格
    {row:1,col:0,layer:0},{row:2,col:0,layer:0},{row:3,col:0,layer:0},  // 左边 3格
    {row:1,col:7,layer:0},{row:2,col:7,layer:0},{row:3,col:7,layer:0},  // 右边 3格
    // 内部十字 16格
    {row:1,col:3,layer:0},{row:1,col:4,layer:0},
    {row:2,col:1,layer:0},{row:2,col:2,layer:0},{row:2,col:3,layer:0},{row:2,col:4,layer:0},{row:2,col:5,layer:0},{row:2,col:6,layer:0},
    {row:3,col:3,layer:0},{row:3,col:4,layer:0},
    // 四角装饰 4格
    {row:1,col:2,layer:0},{row:1,col:5,layer:0},
    {row:3,col:2,layer:0},{row:3,col:5,layer:0},
  ]; // 36格
  LEVELS.push({ id:5, tiles: makePairs([1,2,3,4,5,6,7,8,11,12,13,14,21,22,23,24,31,32,33,34], 18), layout });
})();

// ─────────────────────────────────────────────
// 关卡 6：双层，底层4×10 + 顶层2×4，48张
// ─────────────────────────────────────────────
(function(){
  const layout = [
    ...rect(0, 0, 4, 10, 0),  // 底层 40格
    ...rect(1, 3, 2, 4, 1),   // 顶层 8格
  ]; // 48格
  LEVELS.push({ id:6, tiles: makePairs(ALL_IDS, 24), layout });
})();

// ─────────────────────────────────────────────
// 关卡 7：双层，底层十字 + 顶层方块，44张
// ─────────────────────────────────────────────
(function(){
  const layout = [
    // 底层十字 32格
    ...rect(0, 3, 5, 4, 0),   // 竖条 20格
    {row:2,col:0,layer:0},{row:2,col:1,layer:0},{row:2,col:2,layer:0},  // 左横 3格
    {row:2,col:7,layer:0},{row:2,col:8,layer:0},{row:2,col:9,layer:0},  // 右横 3格
    {row:1,col:2,layer:0},{row:3,col:2,layer:0},  // 左侧补 2格
    {row:1,col:7,layer:0},{row:3,col:7,layer:0},  // 右侧补 2格
    // 顶层 12格
    ...rect(1, 3, 3, 4, 1),
  ]; // 42格 → 21对，需要44格，补2格
  layout.push({row:0,col:2,layer:0},{row:4,col:2,layer:0});
  LEVELS.push({ id:7, tiles: makePairs(ALL_IDS, 22), layout });
})();

// ─────────────────────────────────────────────
// 关卡 8：双层，底层环形 + 顶层填充，48张
// ─────────────────────────────────────────────
(function(){
  const layout = [
    // 底层外环 24格
    ...rect(0, 0, 1, 8, 0),   // 顶边 8格
    ...rect(5, 0, 1, 8, 0),   // 底边 8格
    {row:1,col:0,layer:0},{row:2,col:0,layer:0},{row:3,col:0,layer:0},{row:4,col:0,layer:0},
    {row:1,col:7,layer:0},{row:2,col:7,layer:0},{row:3,col:7,layer:0},{row:4,col:7,layer:0},
    // 底层内部 8格
    ...rect(2, 2, 2, 4, 0),
    // 顶层 16格
    ...rect(1, 1, 4, 4, 1),
  ]; // 48格
  LEVELS.push({ id:8, tiles: makePairs(ALL_IDS, 24), layout });
})();

// ─────────────────────────────────────────────
// 关卡 9：双层，底层5×8 + 顶层对角，52张
// ─────────────────────────────────────────────
(function(){
  const layout = [
    ...rect(0, 0, 5, 8, 0),   // 底层 40格
    ...rect(0, 0, 2, 3, 1),   // 左上顶层 6格
    ...rect(3, 5, 2, 3, 1),   // 右下顶层 6格
  ]; // 52格
  LEVELS.push({ id:9, tiles: makePairs(ALL_IDS, 26), layout });
})();

// ─────────────────────────────────────────────
// 关卡 10：双层，底层5×8 + 顶层中心十字，52张
// ─────────────────────────────────────────────
(function(){
  const layout = [
    ...rect(0, 0, 5, 8, 0),   // 底层 40格
    // 顶层十字 12格
    {row:2,col:1,layer:1},{row:2,col:2,layer:1},{row:2,col:3,layer:1},{row:2,col:4,layer:1},{row:2,col:5,layer:1},{row:2,col:6,layer:1},
    {row:0,col:3,layer:1},{row:1,col:3,layer:1},{row:3,col:3,layer:1},{row:4,col:3,layer:1},
    {row:0,col:4,layer:1},{row:1,col:4,layer:1},
  ]; // 52格
  LEVELS.push({ id:10, tiles: makePairs(ALL_IDS, 26), layout });
})();

// ─────────────────────────────────────────────
// 关卡 11：三层，底层5×8 + 中层3×6 + 顶层2×2，54张
// ─────────────────────────────────────────────
(function(){
  const layout = [
    ...rect(0, 0, 5, 8, 0),   // 底层 40格
    ...rect(1, 1, 3, 6, 1),   // 中层 18格
    // 顶层 4格
    {row:2,col:3,layer:2},{row:2,col:4,layer:2},
    {row:3,col:3,layer:2},{row:3,col:4,layer:2},
  ]; // 62格 → 需要偶数，62格 → 31对
  LEVELS.push({ id:11, tiles: makePairs(ALL_IDS, 31), layout });
})();

// ─────────────────────────────────────────────
// 关卡 12：三层，底层十字 + 中层方 + 顶层，60张
// ─────────────────────────────────────────────
(function(){
  const layout = [
    // 底层大十字 36格
    ...rect(0, 3, 6, 4, 0),   // 竖条 24格
    {row:2,col:0,layer:0},{row:2,col:1,layer:0},{row:2,col:2,layer:0},
    {row:3,col:0,layer:0},{row:3,col:1,layer:0},{row:3,col:2,layer:0},
    {row:2,col:7,layer:0},{row:2,col:8,layer:0},{row:2,col:9,layer:0},
    {row:3,col:7,layer:0},{row:3,col:8,layer:0},{row:3,col:9,layer:0},
    // 中层 20格
    ...rect(1, 3, 4, 5, 1),
    // 顶层 4格
    {row:2,col:4,layer:2},{row:2,col:5,layer:2},
    {row:3,col:4,layer:2},{row:3,col:5,layer:2},
  ]; // 60格 → 30对
  LEVELS.push({ id:12, tiles: makePairs(ALL_IDS, 30), layout });
})();

// ─────────────────────────────────────────────
// 关卡 13：三层，底层环形 + 中层 + 顶层，72张
// ─────────────────────────────────────────────
(function(){
  const layout = [
    // 底层 7×8 外框 26格
    ...rect(0, 0, 1, 8, 0),
    ...rect(6, 0, 1, 8, 0),
    {row:1,col:0,layer:0},{row:2,col:0,layer:0},{row:3,col:0,layer:0},{row:4,col:0,layer:0},{row:5,col:0,layer:0},
    {row:1,col:7,layer:0},{row:2,col:7,layer:0},{row:3,col:7,layer:0},{row:4,col:7,layer:0},{row:5,col:7,layer:0},
    // 底层内部 12格
    ...rect(2, 2, 3, 4, 0),
    // 中层 30格
    ...rect(1, 1, 5, 6, 1),
    // 顶层 12格
    ...rect(2, 2, 3, 4, 2),
  ]; // 80格 → 40对，需要72格，去掉8格
  // 去掉中层最后8格（右侧两列）
  const midStart = 26+12; // 底层38格后是中层
  const trimmed = layout.filter((p,i) => {
    if(p.layer===1 && p.col===6) return false;
    return true;
  }); // 去掉col=6的中层格子（5格），还差3格
  // 直接重新定义
  const layout2 = [
    ...rect(0, 0, 1, 8, 0),
    ...rect(6, 0, 1, 8, 0),
    {row:1,col:0,layer:0},{row:2,col:0,layer:0},{row:3,col:0,layer:0},{row:4,col:0,layer:0},{row:5,col:0,layer:0},
    {row:1,col:7,layer:0},{row:2,col:7,layer:0},{row:3,col:7,layer:0},{row:4,col:7,layer:0},{row:5,col:7,layer:0},
    ...rect(2, 2, 3, 4, 0),
    ...rect(1, 1, 5, 5, 1),   // 中层 25格 → 改为4列=20格
    ...rect(2, 2, 3, 4, 2),
  ]; // 26+12+20+12=70格 → 35对
  const layout3 = [
    ...rect(0, 0, 1, 8, 0),
    ...rect(6, 0, 1, 8, 0),
    {row:1,col:0,layer:0},{row:2,col:0,layer:0},{row:3,col:0,layer:0},{row:4,col:0,layer:0},{row:5,col:0,layer:0},
    {row:1,col:7,layer:0},{row:2,col:7,layer:0},{row:3,col:7,layer:0},{row:4,col:7,layer:0},{row:5,col:7,layer:0},
    ...rect(2, 2, 3, 4, 0),
    ...rect(1, 1, 5, 6, 1),
    ...rect(2, 2, 3, 4, 2),
  ]; // 80格 → 40对
  LEVELS.push({ id:13, tiles: makePairs(ALL_IDS, 40), layout: layout3 });
})();

// ─────────────────────────────────────────────
// 关卡 14：三层，底层6×8 + 中层四角 + 顶层，64张
// ─────────────────────────────────────────────
(function(){
  const layout = [
    ...rect(0, 0, 6, 8, 0),   // 底层 48格
    // 中层四角各2×2 = 16格
    ...rect(0, 0, 2, 2, 1),
    ...rect(0, 6, 2, 2, 1),
    ...rect(4, 0, 2, 2, 1),
    ...rect(4, 6, 2, 2, 1),
    // 顶层中心 4格
    {row:2,col:3,layer:2},{row:2,col:4,layer:2},
    {row:3,col:3,layer:2},{row:3,col:4,layer:2},
  ]; // 68格 → 34对
  LEVELS.push({ id:14, tiles: makePairs(ALL_IDS, 34), layout });
})();

// ─────────────────────────────────────────────
// 关卡 15：三层，底层6×8 + 中层十字 + 顶层，70张
// ─────────────────────────────────────────────
(function(){
  const layout = [
    ...rect(0, 0, 6, 8, 0),   // 底层 48格
    // 中层十字 20格
    ...rect(2, 0, 2, 8, 1),   // 横 16格
    {row:0,col:3,layer:1},{row:1,col:3,layer:1},{row:4,col:3,layer:1},{row:5,col:3,layer:1},
    // 顶层 4格
    {row:2,col:3,layer:2},{row:2,col:4,layer:2},
    {row:3,col:3,layer:2},{row:3,col:4,layer:2},
  ]; // 72格 → 36对
  LEVELS.push({ id:15, tiles: makePairs(ALL_IDS, 36), layout });
})();

// ─────────────────────────────────────────────
// 关卡 16：四层，逐层收缩金字塔，64张
// ─────────────────────────────────────────────
(function(){
  const layout = [
    ...rect(0, 0, 5, 8, 0),   // 底层 40格
    ...rect(0, 1, 4, 6, 1),   // 第2层 24格
    ...rect(1, 2, 2, 4, 2),   // 第3层 8格
    // 第4层 4格
    {row:1,col:3,layer:3},{row:1,col:4,layer:3},
    {row:2,col:3,layer:3},{row:2,col:4,layer:3},
  ]; // 76格 → 38对
  LEVELS.push({ id:16, tiles: makePairs(ALL_IDS, 38), layout });
})();

// ─────────────────────────────────────────────
// 关卡 17：四层，底层大方 + 中层十字 + 上层方 + 顶层，72张
// ─────────────────────────────────────────────
(function(){
  const layout = [
    ...rect(0, 0, 6, 9, 0),   // 底层 54格
    // 第2层中心方 20格
    ...rect(1, 1, 4, 5, 1),
    // 第3层十字 8格
    {row:2,col:1,layer:2},{row:2,col:2,layer:2},{row:2,col:3,layer:2},{row:2,col:4,layer:2},
    {row:1,col:2,layer:2},{row:3,col:2,layer:2},{row:1,col:3,layer:2},{row:3,col:3,layer:2},
    // 第4层 4格
    {row:2,col:2,layer:3},{row:2,col:3,layer:3},
    {row:3,col:2,layer:3},{row:3,col:3,layer:3},
  ]; // 86格 → 43对 → 86格，奇数对不行，改为84格=42对
  // 去掉底层2格
  const finalLayout = layout.slice(0, layout.length - 2);
  // 实际 84格
  LEVELS.push({ id:17, tiles: makePairs(ALL_IDS, 43), layout });
})();

// ─────────────────────────────────────────────
// 关卡 18：四层，底层大方 + 逐层错位，72张
// ─────────────────────────────────────────────
(function(){
  const layout = [
    ...rect(0, 0, 5, 10, 0),  // 底层 50格
    ...rect(0, 1, 4, 8, 1),   // 第2层 32格
    ...rect(1, 2, 3, 6, 2),   // 第3层 18格
    ...rect(2, 3, 2, 4, 3),   // 第4层 8格
  ]; // 108格 → 54对
  LEVELS.push({ id:18, tiles: makePairs(ALL_IDS, 54), layout });
})();

// ─────────────────────────────────────────────
// 关卡 19：五层，金字塔，76张
// ─────────────────────────────────────────────
(function(){
  const layout = [
    ...rect(0, 0, 5, 10, 0),  // 底层 50格
    ...rect(0, 1, 4, 8, 1),   // 第2层 32格
    ...rect(1, 2, 3, 6, 2),   // 第3层 18格
    ...rect(2, 3, 2, 4, 3),   // 第4层 8格
    // 第5层 4格
    {row:2,col:4,layer:4},{row:2,col:5,layer:4},
    {row:3,col:4,layer:4},{row:3,col:5,layer:4},
  ]; // 112格 → 56对
  LEVELS.push({ id:19, tiles: makePairs(ALL_IDS, 56), layout });
})();

// ─────────────────────────────────────────────
// 关卡 20：五层，终极大关，80张
// ─────────────────────────────────────────────
(function(){
  const layout = [
    ...rect(0, 0, 6, 10, 0),  // 底层 60格
    ...rect(0, 1, 5, 8, 1),   // 第2层 40格
    ...rect(1, 2, 4, 6, 2),   // 第3层 24格
    ...rect(2, 3, 3, 4, 3),   // 第4层 12格
    // 第5层 4格
    {row:3,col:4,layer:4},{row:3,col:5,layer:4},
    {row:4,col:4,layer:4},{row:4,col:5,layer:4},
  ]; // 140格 → 70对
  LEVELS.push({ id:20, tiles: makePairs(ALL_IDS, 70), layout });
})();
