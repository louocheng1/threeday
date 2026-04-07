const festivalData = [
  // 4月10日 (經典日)
  {
    name: "蔡秋鳳",
    date: "4月10日 (經典日)",
    genre: "台語獨特苦腔歌后",
    songs: [
      { title: "《金包銀》", url: "https://www.youtube.com/results?search_query=%E8%94%A1%E7%A7%8B%E9%B3%B3+%E9%87%91%E5%8C%85%E9%8A%80" },
      { title: "《酒落喉》", url: "https://www.youtube.com/results?search_query=%E8%94%A1%E7%A7%8B%E9%B3%B3+%E9%85%92%E8%90%BD%E5%96%89" },
      { title: "《悲情的戀夢》", url: "https://www.youtube.com/results?search_query=%E8%94%A1%E7%A7%8B%E9%B3%B3+%E6%82%B2%E6%83%85%E7%9A%84%E6%88%80%E5%A4%A2" },
      { title: "《一口氣》", url: "https://www.youtube.com/results?search_query=%E8%94%A1%E7%A7%8B%E9%B3%B3+%E4%B8%80%E5%8F%A3%E6%B0%A3" },
      { title: "《相思海》", url: "https://www.youtube.com/results?search_query=%E8%94%A1%E7%A7%8B%E9%B3%B3+%E7%9B%B8%E6%80%9D%E6%B5%B7" }
    ]
  },
  {
    name: "沈文程",
    date: "4月10日 (經典日)",
    genre: "台語金曲歌王",
    songs: [
      { title: "《心事誰人知》", url: "https://www.youtube.com/results?search_query=%E6%B2%88%E6%96%87%E7%A8%8B+%E5%BF%83%E4%BA%8B%E8%AA%B0%E4%BA%BA%E7%9F%A5" },
      { title: "《舊情也綿綿》", url: "https://www.youtube.com/results?search_query=%E6%B2%88%E6%96%87%E7%A8%8B+%E8%88%8A%E6%83%85%E4%B9%9F%E7%B6%BF%E7%B6%BF" },
      { title: "《來去台東》", url: "https://www.youtube.com/results?search_query=%E6%B2%88%E6%96%87%E7%A8%8B+%E4%BE%86%E5%8E%BB%E5%8F%B0%E6%9D%B1" },
      { title: "《五月十一彼下埔》", url: "https://www.youtube.com/results?search_query=%E6%B2%88%E6%96%87%E7%A8%8B+%E4%BA%94%E6%9C%88%E5%8D%81%E4%B8%80%E5%BD%BC%E4%B8%8B%E5%9F%94" },
      { title: "《溫暖的秋天》", url: "https://www.youtube.com/results?search_query=%E6%B2%88%E6%96%87%E7%A8%8B+%E6%BA%AB%E6%9A%96%E7%9A%84%E7%A7%8B%E5%A4%A9" }
    ]
  },
  {
    name: "藍又時",
    date: "4月10日 (經典日)",
    genre: "療癒系女聲",
    songs: [
      { title: "《曾經太年輕》", url: "https://www.youtube.com/results?search_query=%E8%97%8D%E5%8F%88%E6%99%82+%E6%9B%BE%E7%B6%93%E5%A4%AA%E5%B9%B4%E8%BC%95" },
      { title: "《秘密》", url: "https://www.youtube.com/results?search_query=%E8%97%8D%E5%8F%88%E6%99%82+%E7%A7%98%E5%AF%86" },
      { title: "《孤單心事》", url: "https://www.youtube.com/results?search_query=%E8%97%8D%E5%8F%88%E6%99%82+%E5%AD%A4%E5%96%AE%E5%BF%83%E4%BA%8B" },
      { title: "《倫敦的愛情》", url: "https://www.youtube.com/results?search_query=%E8%97%8D%E5%8F%88%E6%99%82+%E5%80%AB%E6%95%A6%E7%9A%84%E6%84%9B%E6%83%85" },
      { title: "《聽說聽說》", url: "https://www.youtube.com/results?search_query=%E8%97%8D%E5%8F%88%E6%99%82+%E8%81%BD%E8%AA%AA%E8%81%BD%E8%AA%AA" }
    ]
  },
  {
    name: "曾瑋中",
    date: "4月10日 (經典日)",
    genre: "台語爆紅歌王",
    songs: [
      { title: "《必巡》", url: "https://www.youtube.com/results?search_query=%E6%9B%BE%E7%11%8B%E4%B8%AD+%E5%BF%85%E5%B7%A1" },
      { title: "《後世人》", url: "https://www.youtube.com/results?search_query=%E6%9B%BE%E7%11%8B%E4%B8%AD+%E5%BE%8C%E4%B8%96%E4%BA%BA" },
      { title: "《總會有一工》", url: "https://www.youtube.com/results?search_query=%E6%9B%BE%E7%11%8B%E4%B8%AD+%E7%B8%BD%E6%9C%83%E6%9C%89%E4%B8%80%E5%B7%A5" },
      { title: "《思念你的時》", url: "https://www.youtube.com/results?search_query=%E6%9B%BE%E7%11%8B%E4%B8%AD+%E6%80%9D%E5%BF%B5%E4%BD%A0%E7%9A%84%E6%99%82" },
      { title: "《若無你佇阮身邊》", url: "https://www.youtube.com/results?search_query=%E6%9B%BE%E7%11%8B%E4%B8%AD+%E8%8B%A5%E7%84%A1%E4%BD%A0%E4%BD%87%E9%98%AE%E8%BA%AB%E9%82%8A" }
    ]
  },
  {
    name: "亦帆",
    date: "4月10日 (經典日)",
    genre: "實力派歌手",
    songs: [
      { title: "《淚崩了》", url: "https://www.youtube.com/results?search_query=%E4%BA%A6%E5%B8%86+%E6%B7%9A%E5%B4%A9%E4%BA%86" },
      { title: "《踏破鐵鞋》", url: "https://www.youtube.com/results?search_query=%E4%BA%A6%E5%B8%86+%E8%B8%8F%E7%A0%B4%E9%90%B5%E9%9E%8B" },
      { title: "《砍掉重練》", url: "https://www.youtube.com/results?search_query=%E4%BA%A6%E5%B8%86+%E7%A0%8D%E6%8E%89%E9%87%8D%E7%B7%B4" },
      { title: "《另存心檔》", url: "https://www.youtube.com/results?search_query=%E4%BA%A6%E5%B8%86+%E5%8F%A6%E5%AD%98%E5%BF%83%E6%AA%94" },
      { title: "《亦帆風順》", url: "https://www.youtube.com/results?search_query=%E4%BA%A6%E5%B8%86+%E4%BA%A6%E5%B8%86%E9%A2%A8%E9%A0%86" }
    ]
  },
  // 4月11日 (搖滾日)
  {
    name: "美秀集團",
    date: "4月11日 (搖滾日)",
    genre: "台式賽博龐克樂團",
    songs: [
      { title: "《捲菸》", url: "https://www.youtube.com/results?search_query=%E7%BE%8E%E7%A7%80%E9%9B%86%E5%9C%98+%E6%8D%B2%E8%8F%B8" },
      { title: "《擋一根》", url: "https://www.youtube.com/results?search_query=%E7%BE%8E%E7%A7%80%E9%9B%86%E5%9C%98+%E6%93%8B%E4%B8%80%E6%A0%B9" },
      { title: "《心悶》", url: "https://www.youtube.com/results?search_query=%E7%BE%8E%E7%A7%80%E9%9B%86%E5%9C%98+%E5%BF%83%E6%82%B6" },
      { title: "《我要你愛》", url: "https://www.youtube.com/results?search_query=%E7%BE%8E%E7%A7%80%E9%9B%86%E5%9C%98+%E6%88%91%E8%A6%81%E4%BD%A0%E6%84%9B" },
      { title: "《愛情的大壞蛋》", url: "https://www.youtube.com/results?search_query=%E7%BE%8E%E7%A7%80%E9%9B%86%E5%9C%98+%E6%84%9B%E6%83%85%E7%9A%84%E5%A4%A7%E5%A3%9E%E8%9B%8B" }
    ]
  },
  {
    name: "Who Cares 胡凱兒",
    date: "4月11日 (搖滾日)",
    genre: "新一代情緒搖滾",
    songs: [
      { title: "《你給過我的快樂》", url: "https://www.youtube.com/results?search_query=Who+Cares+%E8%83%A1%E5%87%B1%E5%85%92+%E4%BD%A0%E7%B5%A6%E9%81%8E%E6%88%91%E7%9A%84%E5%BF%AB%E6%A8%82" },
      { title: "《花季》", url: "https://www.youtube.com/results?search_query=Who+Cares+%E8%83%A1%E5%87%B1%E5%85%92+%E8%8A%B1%E5%AD%A3" },
      { title: "《昨天》", url: "https://www.youtube.com/results?search_query=Who+Cares+%E8%83%A1%E5%87%B1%E5%85%92+%E6%98%A8%E5%A4%A9" },
      { title: "《菸癮》", url: "https://www.youtube.com/results?search_query=Who+Cares+%E8%83%A1%E5%87%B1%E5%85%92+%E8%8F%B8%E7%99%AE" },
      { title: "《不得不捨得》", url: "https://www.youtube.com/results?search_query=Who+Cares+%E8%83%A1%E5%87%B1%E5%85%92+%E4%B8%8D%E5%BE%97%E4%B8%8D%E6%8D%A8%E5%BE%97" }
    ]
  },
  {
    name: "公館青少年 GGteens",
    date: "4月11日 (搖滾日)",
    genre: "校園實力樂團",
    songs: [
      { title: "《至少我們都還沒放棄》", url: "https://www.youtube.com/results?search_query=%E5%85%AC%E9%A4%A8%E9%9D%92%E5%B0%91%E5%B9%B4+%E8%87%B3%E5%B0%91%E6%88%91%E5%80%91%E9%83%BD%E9%82%84%E6%B2%92%E6%94%BE%E6%A3%84" },
      { title: "《等你會不會只是慣性》", url: "https://www.youtube.com/results?search_query=%E5%85%AC%E9%A4%A8%E9%9D%92%E5%B0%91%E5%B9%B4+%E7%AD%89%E4%BD%A0%E6%9C%83%E4%B8%8D%E6%9C%83%E5%8F%AA%E6%98%AF%E6%85%A3%E6%80%A7" },
      { title: "《偶超級宇宙無敵霹靂愛尼》", url: "https://www.youtube.com/results?search_query=%E5%85%AC%E9%A4%A8%E9%9D%92%E5%B0%91%E5%B9%B4+%E5%81%B6%E8%B6%85%E7%B4%9A%E5%AE%87%E5%AE%99%E7%84%A1%E6%95%B5%E9%9C%B9%E9%9D%82%E6%84%9B%E5%B0%BC" },
      { title: "《要不要跟我出去走一走》", url: "https://www.youtube.com/results?search_query=%E5%85%AC%E9%A4%A8%E9%9D%92%E5%B0%91%E5%B9%B4+%E8%A6%81%E4%B8%8D%E8%A6%81%E8%B7%9F%E6%88%91%E5%87%BA%E5%8E%BB%E8%B5%B0%E4%B8%80%E8%B5%B0" },
      { title: "《你到底在選擇什麼》", url: "https://www.youtube.com/results?search_query=%E5%85%AC%E9%A4%A8%E9%9D%92%E5%B0%91%E5%B9%B4+%E4%BD%A0%E5%88%B0%E5%BA%95%E5%9C%A8%E9%81%B8%E6%93%87%E4%BB%80%E9%BA%BC" }
    ]
  },
  {
    name: "李竺芯",
    date: "4月11日 (搖滾日)",
    genre: "跨界藝術歌姬",
    songs: [
      { title: "《足芳足芳》", url: "https://www.youtube.com/results?search_query=%E6%9D%8E%E7%AB%BA%E8%8A%AF+%E8%B6%B3%E8%8A%B3%E8%B6%B3%E8%8A%B3" },
      { title: "《拌拌咧》", url: "https://www.youtube.com/results?search_query=%E6%9D%8E%E7%AB%BA%E8%8A%AF+%E6%8B%8C%E6%8B%8C%E5%97%8C" },
      { title: "《水》", url: "https://www.youtube.com/results?search_query=%E6%9D%8E%E7%AB%BA%E8%8A%AF+%E6%B0%B4" },
      { title: "《阿美蝶》", url: "https://www.youtube.com/results?search_query=%E6%9D%8E%E7%AB%BA%E8%8A%AF+%E9%98%BF%E7%BE%8E%E8%9D%B6" },
      { title: "《台灣查某囝》", url: "https://www.youtube.com/results?search_query=%E6%9D%8E%E7%AB%BA%E8%8A%AF+%E5%8F%B0%E7%81%A3%E6%9F%A5%E6%9F%90%E5%9B%9D" }
    ]
  },
  {
    name: "粗大Band",
    date: "4月11日 (搖滾日)",
    genre: "流行龐克樂團",
    songs: [
      { title: "《留下來陪我》", url: "https://www.youtube.com/results?search_query=%E7%B2%97%E5%A4%A7Band+%E7%95%99%E4%B8%8B%E4%BE%86%E9%99%AA%E6%88%91" },
      { title: "《大薯》", url: "https://www.youtube.com/results?search_query=%E7%B2%97%E5%A4%A7Band+%E5%A4%A7%E8%96%AF" },
      { title: "《好好生活》", url: "https://www.youtube.com/results?search_query=%E7%B2%97%E5%A4%A7Band+%E5%A5%BD%E5%A5%BD%E7%94%9F%E6%B4%BB" },
      { title: "《無可救藥的浪漫》", url: "https://www.youtube.com/results?search_query=%E7%B2%97%E5%A4%A7Band+%E7%84%A1%E5%8F%AF%E6%95%91%E8%97%A5%E7%9A%84%E6%AA%94%E6%BC%AB" },
      { title: "《紀念的歌》", url: "https://www.youtube.com/results?search_query=%E7%B2%97%E5%A4%A7Band+%E7%B4%80%E5%BF%B5%E7%9A%84%E6%AD%83" }
    ]
  },
  // 4月12日 (流行金曲日)
  {
    name: "韋禮安 (WeiBird)",
    date: "4月12日 (流行金曲日)",
    genre: "創作才子",
    songs: [
      { title: "《如果可以》", url: "https://www.youtube.com/results?search_query=%E9%9F%8B%E7%A6%AE%E5%AE%89+%E5%A6%82%E6%9E%9C%E5%8F%AF%E4%BB%A5" },
      { title: "《女孩》", url: "https://www.youtube.com/results?search_query=%E9%9F%8B%E7%A6%AE%E5%AE%89+%E5%A5%B3%E5%AD%A9" },
      { title: "《別說沒愛過》", url: "https://www.youtube.com/results?search_query=%E9%9F%8B%E7%A6%AE%E5%AE%89+%E5%88%A5%E8%AA%AA%E6%B2%92%E6%84%9B%E9%81%8E" },
      { title: "《慢慢等》", url: "https://www.youtube.com/results?search_query=%E9%9F%8B%E7%A6%AE%E5%AE%89+%E6%85%A2%E6%85%A2%E7%AD%89" },
      { title: "《在你身邊》", url: "https://www.youtube.com/results?search_query=%E9%9F%8B%E7%A6%AE%E5%AE%89+%E5%9C%A8%E4%BD%A0%E8%BA%AB%E9%82%8A" }
    ]
  },
  {
    name: "孝琳 (HYOLYN)",
    date: "4月12日 (流行金曲日)",
    genre: "韓國唱跳女神",
    songs: [
      { title: "《Dally》", url: "https://www.youtube.com/results?search_query=%E5%AD%9D%E7%00%B3+Dally" },
      { title: "《BAE》", url: "https://www.youtube.com/results?search_query=%E5%AD%9D%E7%00%B3+BAE" },
      { title: "《See Sea》", url: "https://www.youtube.com/results?search_query=%E5%AD%9D%E7%00%B3+See+Sea" },
      { title: "《Blue Moon》", url: "https://www.youtube.com/results?search_query=%E5%AD%9D%E7%00%B3+Blue+Moon" },
      { title: "《Goodbye》", url: "https://www.youtube.com/results?search_query=%E5%AD%9D%E7%00%B3+Goodbye" }
    ]
  },
  {
    name: "怕胖團 (POP MART)",
    date: "4月12日 (流行金曲日)",
    genre: "流行龐克樂團",
    songs: [
      { title: "《魚》", url: "https://www.youtube.com/results?search_query=%E6%80%95%E8%83%96%E5%9C%98+%E9%AD%9A" },
      { title: "《流浪王子》", url: "https://www.youtube.com/results?search_query=%E6%80%95%E8%83%96%E5%9C%98+%E6%B5%81%E6%B5%AA%E7%8E%8B%E5%AD%90" },
      { title: "《X》", url: "https://www.youtube.com/results?search_query=%E6%80%95%E8%83%96%E5%9C%98+X" },
      { title: "《月亮不會亮》", url: "https://www.youtube.com/results?search_query=%E6%80%95%E8%83%96%E5%9C%98+%E6%9C%88%E4%BA%AE%E4%B8%8D%E6%9C%83%E4%BA%AE" },
      { title: "《當你在最需要的時候》", url: "https://www.youtube.com/results?search_query=%E6%80%95%E8%83%96%E5%9C%98+%E7%95%B6%E4%BD%A0%E5%9C%A8%E6%9C%80%E9%9C%80%E8%A6%81%E7%9A%84%E6%99%82%E5%80%99" }
    ]
  },
  {
    name: "陳忻玥",
    date: "4月12日 (流行金曲日)",
    genre: "爆發力女聲",
    songs: [
      { title: "《煙幕》", url: "https://www.youtube.com/results?search_query=%E9%99%B3%E5%BF%BB%E7%8E%A5+%E7%85%99%E5%B9%95" },
      { title: "《炙愛》", url: "https://www.youtube.com/results?search_query=%E9%99%B3%E5%BF%BB%E7%8E%A5+%E7%82%99%E6%84%9B" },
      { title: "《Without You》", url: "https://www.youtube.com/results?search_query=%E9%99%B3%E5%BF%BB%E7%8E%A5+Without+You" },
      { title: "《I'm Alive》", url: "https://www.youtube.com/results?search_query=%E9%99%B3%E5%BF%BB%E7%8E%A5+I'm+Alive" },
      { title: "《入土之前》", url: "https://www.youtube.com/results?search_query=%E9%99%B3%E5%BF%BB%E7%8E%A5+%E5%85%A5%E5%9C%9F%E4%B9%8B%E5%89%8D" }
    ]
  },
  {
    name: "王艷薇",
    date: "4月12日 (流行金曲日)",
    genre: "靈性嗓音創作人",
    songs: [
      { title: "《離開我的依賴》", url: "https://www.youtube.com/results?search_query=%E7%8E%8B%E8%89%B7%E8%96%87+%E9%9B%A2%E9%96%8B%E6%88%91%E7%9A%84%E4%BE%9D%E8%B3%B4" },
      { title: "《框不住的愛》", url: "https://www.youtube.com/results?search_query=%E7%8E%8B%E8%89%B7%E8%96%87+%E6%A1%86%E4%B8%8D%E4%BD%8F%E7%9A%84%E6%84%9B" },
      { title: "《保存期限》", url: "https://www.youtube.com/results?search_query=%E7%8E%8B%E8%89%B7%E8%96%87+%E4%BF%9D%E5%AD%98%E6%9C%9F%E9%99%90" },
      { title: "《天使親吻過的聲音》", url: "https://www.youtube.com/results?search_query=%E7%8E%8B%E8%89%B7%E8%96%87+%E5%A4%A9%E4%BD%BF%E8%A6%AA%E5%90%BB%E9%81%8E%E7%9A%84%E8%81%B2%E9%9F%B3" },
      { title: "《無色憂傷》", url: "https://www.youtube.com/results?search_query=%E7%8E%8B%E8%89%B7%E8%96%87+%E7%84%A1%E8%89%B2%E6%86%82%E5%82%B7" }
    ]
  },
  {
    name: "someshiit 山姆",
    date: "4月12日 (流行金曲日)",
    genre: "獨立饒舌詩人",
    songs: [
      { title: "《那些勸我別抽菸的人都死了》", url: "https://www.youtube.com/results?search_query=someshiit+%E5%B1%B1%E5%A7%86+%E9%82%A3%E4%BA%9B%E5%8B%B8%E6%88%91%E5%88%A5%E6%8A%BD%E8%8F%B8%E7%9A%84%E4%BA%BA%E9%83%BD%E6%AD%BB%E4%BA%86" },
      { title: "《在台北生的病》", url: "https://www.youtube.com/results?search_query=someshiit+%E5%B1%B1%E5%A7%86+%E5%9C%A8%E5%8F%B0%E5%8C%97%E7%94%9F%E7%9A%84%E7%97%85" },
      { title: "《善良是》", url: "https://www.youtube.com/results?search_query=someshiit+%E5%B1%B1%E5%A7%86+%E5%96%84%E8%89%AF%E6%98%AF" },
      { title: "《日有所思, 夜沒有夢》", url: "https://www.youtube.com/results?search_query=someshiit+%E5%B1%B1%E5%A7%86+%E6%97%A5%E6%9C%89%E6%89%80%E6%80%9D+%E5%A4%9C%E6%B2%92%E6%9C%89%E5%A4%A2" },
      { title: "《為什麼我無法成為我想成為的人》", url: "https://www.youtube.com/results?search_query=someshiit+%E5%B1%B1%E5%A7%86+%E7%82%BA%E4%BB%80%E9%BA%BC%E6%88%91%E7%84%A1%E6%B3%95%E6%88%90%E7%82%BA%E6%88%91%E6%83%B3%E6%88%90%E7%82%BA%E7%9A%84%E4%BA%BA" }
    ]
  }
];
