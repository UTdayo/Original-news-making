const newsData = [

  {
    title:"巨大 ペンギン 大阪 出現",
    detail:"現場では多くの人が撮影しSNSで話題となっています。大阪駅周辺では一時騒然となりました。専門家によると、この巨大ペンギンは未知の種類の可能性があるとのことです。",
    image:"https://picsum.photos/220/140?random=1",
    category:"国内",
    time:Date.now(),
    fake:12,
    views:340000,
    likes:1200,
    commentList:[]
  }

];

let currentNews = null;

/* 速報バー */

function updateTicker(){

  const ticker =
    document.getElementById("tickerText");

  const breakingNews =
    newsData.filter(news => {

      const minutes =
        Math.floor(
          (Date.now() - news.time)/60000
        );

      return minutes < 30;

    });

  ticker.textContent =
    breakingNews
    .map(news => `速報：${news.title}`)
    .join(" ｜ ");

}

/* 急上昇 */

function updateTrends(){

  const trendList =
    document.getElementById("trendList");

  trendList.innerHTML = "";

  const words = [];

  newsData.forEach(news => {

    const cleaned =
      news.title.replace(/[、。！？]/g,"");

    const splitWords =
      cleaned.split(" ");

    splitWords.forEach(word => {

      if(word.length >= 2){

        words.push(word);

      }

    });

  });

  const count = {};

  words.forEach(word => {

    count[word] =
      (count[word] || 0) + 1;

  });

  const sorted =
    Object.entries(count)
    .sort((a,b)=>b[1]-a[1]);

  sorted.slice(0,5).forEach(item => {

    const li =
      document.createElement("li");

    li.textContent = item[0];

    trendList.appendChild(li);

  });

}

/* 描画 */

function renderNews(){

  const newsList =
    document.getElementById("newsList");

  newsList.innerHTML = "";

  newsData.forEach((news,index) => {

    const minutes =
      Math.floor(
        (Date.now() - news.time)/60000
      );

    const isBreaking =
      minutes < 30;

    const item =
      document.createElement("div");

    item.className = "news-item";

    item.setAttribute(
      "data-category",
      news.category
    );

    const shortText =
      news.detail.length > 15
      ? news.detail.substring(0,15) + "..."
      : news.detail;

    item.innerHTML = `

      <img src="${news.image}">

      <div class="content">

        <div class="category">

          ${
            isBreaking
            ? "速報"
            : news.category
          }

        </div>

        <h2>
          ${news.title}
        </h2>

        <p class="preview-text">
          ${shortText}
        </p>

        <div class="time">

          ${
            minutes < 60
            ? `${minutes}分前`
            : `${Math.floor(minutes/60)}時間前`
          }

        </div>

        <div class="fake">
          フェイク度：${news.fake}%
        </div>

        <div class="views">
          👀 ${news.views.toLocaleString()}閲覧
        </div>

        <div class="comment-count">
          💬 ${news.commentList.length}件のコメント
        </div>

        <div class="likes">

          <button
            class="like-btn"
            onclick="likeNews(event,${index})"
          >
            👍 ${news.likes}
          </button>

        </div>

      </div>

    `;

    item.onclick = () => {

      openArticle(news,index);

    };

    newsList.prepend(item);

  });

  updateTicker();

  updateTrends();

}

renderNews();

/* いいね */

function likeNews(event,index){

  event.stopPropagation();

  newsData[index].likes++;

  renderNews();

}

/* モーダル */

function openModal(){

  document.getElementById("modal")
  .style.display = "flex";

}

function closeModal(){

  document.getElementById("modal")
  .style.display = "none";

}

/* ニュース追加 */

function addNews(){

  const title =
    document.getElementById("titleInput").value;

  const detail =
    document.getElementById("detailInput").value;

  const image =
    document.getElementById("imageInput").value ||
    `https://picsum.photos/220/140?random=${Math.random()}`;

  if(title.trim()==="" || detail.trim()===""){

    alert("入力して！");
    return;

  }

  const categories = [
    "国内",
    "科学",
    "宇宙",
    "エンタメ",
    "謎"
  ];

  const category =
    categories[
      Math.floor(Math.random()*categories.length)
    ];

  const longDetail =
    detail + " " +
    detail + " " +
    detail;

  const news = {

    title,
    detail:longDetail,
    image,
    category,
    time:Date.now(),
    fake:Math.floor(Math.random()*100),
    views:Math.floor(Math.random()*900000),
    likes:Math.floor(Math.random()*5000),
    commentList:[]

  };

  newsData.unshift(news);

  document.getElementById("heroTitle")
  .textContent = title;

  document.getElementById("heroImage")
  .src = image;

  renderNews();

  closeModal();

  document.getElementById("titleInput").value = "";
  document.getElementById("detailInput").value = "";
  document.getElementById("imageInput").value = "";

}

/* 検索 */

function searchNews(){

  const input =
    document.getElementById("searchInput")
    .value
    .toLowerCase();

  const items =
    document.querySelectorAll(".news-item");

  items.forEach(item => {

    const text =
      item.innerText.toLowerCase();

    item.style.display =
      text.includes(input)
      ? "flex"
      : "none";

  });

}

/* カテゴリ */

function filterCategory(category){

  const items =
    document.querySelectorAll(".news-item");

  items.forEach(item => {

    const itemCategory =
      item.getAttribute("data-category");

    item.style.display =
      category==="all" ||
      itemCategory===category
      ? "flex"
      : "none";

  });

}

/* 記事 */

function openArticle(news,index){

  currentNews = index;

  news.views++;

  document.getElementById("articlePage")
  .style.display = "block";

  document.getElementById("articleTitle")
  .textContent = news.title;

  document.getElementById("articleDetail")
  .textContent = news.detail;

  document.getElementById("articleImage")
  .src = news.image;

  renderComments();

  renderNews();

}

function closeArticle(){

  document.getElementById("articlePage")
  .style.display = "none";

}

/* コメント */

function renderComments(){

  const commentList =
    document.getElementById("commentList");

  commentList.innerHTML = "";

  newsData[currentNews]
  .commentList
  .forEach(text => {

    const comment =
      document.createElement("div");

    comment.className = "comment";

    comment.textContent = text;

    commentList.prepend(comment);

  });

}

function addComment(){

  const input =
    document.getElementById("commentInput");

  const text =
    input.value;

  if(text.trim()==="") return;

  newsData[currentNews]
  .commentList
  .push(text);

  input.value = "";

  renderComments();

  renderNews();

}

/* 広告 */

function openAdModal(){

  document.getElementById("adModal")
  .style.display = "flex";

}

function closeAdModal(){

  document.getElementById("adModal")
  .style.display = "none";

}

function addAd(){

  const title =
    document.getElementById("adTitle").value;

  const text =
    document.getElementById("adText").value;

  const image =
    document.getElementById("adImage").value ||
    `https://picsum.photos/400/200?random=${Math.random()}`;

  const adsArea =
    document.getElementById("adsArea");

  const ad =
    document.createElement("div");

  ad.className = "ad-box";

  ad.innerHTML = `

    <div class="ad-label">
      広告
    </div>

    <img src="${image}">

    <div class="ad-content">

      <h4>
        ${title}
      </h4>

      <p>
        ${text}
      </p>

    </div>

  `;

  adsArea.prepend(ad);

  closeAdModal();

}

/* 自動更新 */

setInterval(() => {

  renderNews();

},60000);