import { FieldType, fieldDecoratorKit, FormItemComponent, FieldExecuteCode, AuthorizationType } from 'dingtalk-docs-cool-app';


const { t } = fieldDecoratorKit;

// 通过addDomainList添加请求接口的域名
fieldDecoratorKit.setDomainList(['api.exchangerate-api.com','token.yishangcloud.cn','open.feishu.cn','pay.xunkecloud.cn']);

fieldDecoratorKit.setDecorator({
  name: 'TikTok 视频详情提取',
  // 定义AI 字段的i18n语言资源
  i18nMap: {
    'zh-CN': {
     "videoUrl": "输入的视频链接",
        "aweme_id": "内容ID",
        "nickname": "作者昵称",
        "unique_id": "作者用户名",
        "uid": "作者ID",
        "desc": "标题/正文",
        "hashtags": "话题标签",
        "play_count": "播放数",
        "digg_count": "点赞数",
        "comment_count": "评论数",
        "collect_count": "收藏数",
        "share_count": "分享数",
        "duration_seconds": "时长（秒）",
        "content_url": "内容链接",
        "cover_url": "封面图",
        "create_time": "发布时间",
        "fetched_at": "抓取时间"
}
,
      'en-US': {
    "videoUrl": "Input video link",
    "aweme_id": "Content ID",
    "nickname": "Author nickname",
    "unique_id": "Author username",
    "uid": "Author ID",
    "desc": "Title / Content",
    "hashtags": "Hashtags",
    "play_count": "Play count",
    "digg_count": "Like count",
    "comment_count": "Comment count",
    "collect_count": "Collect count",
    "share_count": "Share count",
    "duration_seconds": "Duration (seconds)",
    "content_url": "Content link",
    "cover_url": "Cover image",
    "create_time": "Publish time",
    "fetched_at": "Fetch time"
}

,
      'ja-JP': {
    "videoUrl": "入力動画リンク",
    "aweme_id": "コンテンツID",
    "nickname": "作者ニックネーム",
    "unique_id": "作者ユーザー名",
    "uid": "作者ID",
    "desc": "タイトル/本文",
    "hashtags": "ハッシュタグ",
    "play_count": "再生数",
    "digg_count": "いいね数",
    "comment_count": "コメント数",
    "collect_count": "保存数",
    "share_count": "シェア数",
    "duration_seconds": "動画長さ（秒）",
    "content_url": "コンテンツリンク",
    "cover_url": "カバー画像",
    "create_time": "投稿時間",
    "fetched_at": "取得時間"
}

,
  },
    errorMessages: {
    // 定义错误信息集合
    'error2': t('errorTips2'),
    'error1': t('errorTips1'),
    'error3': t('errorTips3'),
    'error4': t('errorTips4'),
  },
  authorizations: 
    {
      id: 'auth_id',// 授权的id，用于context.fetch第三个参数指定使用
      platform: 'yishangcloud',// 授权平台，目前可以填写当前平台名称
      type: AuthorizationType.HeaderBearerToken, // 授权类型
      required: true,// 设置为选填，用户如果填了授权信息，请求中则会携带授权信息，否则不带授权信息
      instructionsUrl: "https://token.yishangcloud.cn/",// 帮助链接，告诉使用者如何填写这个apikey
      label: '关联账号', // 授权平台，告知用户填写哪个平台的信息
      tooltips: '请配置授权', // 提示，引导用户添加授权
      icon: { // 当前平台的图标
        light: 'https://token.yishangcloud.cn/logo1.png', 
        dark: 'https://token.yishangcloud.cn/logo1.png'
      }
    },
  // 定义AI 字段的入参
  formItems: [
    {
      key: 'videoUrl',
      label: t('videoUrl'),
      component: FormItemComponent.FieldSelect,
      tooltips: {
        title:  '请传入视频链接'  
      },
      props: {
        mode: 'single',
        supportTypes: [FieldType.Text],
      },
      validator: {
        required: true,
      }
    }
    
  ],
  // 定义AI 字段的返回结果类型
  resultType: {
    type: FieldType.Object,
     extra: {
      icon: {
        light: 'https://lf3-static.bytednsdoc.com/obj/eden-cn/abjayvoz/ljhwZthlaukjlkulzlp/2025Q4/common_pack/7572513111346167811_%E6%8A%96%E9%9F%B3.png',
      },
      properties: [
        { key: 'aweme_id', type: FieldType.Text, title: t('aweme_id'), primary: true },
        { key: 'nickname', type: FieldType.Text, title: t('nickname') },
        { key: 'unique_id', type: FieldType.Text, title: t('unique_id') },
        { key: 'uid', type: FieldType.Text, title: t('uid') },
        { key: 'desc', type: FieldType.Text, title: t('desc') },
        { key: 'hashtags', type: FieldType.Text, title: t('hashtags') },
        { key: 'play_count', type: FieldType.Number, title: t('play_count') },
        { key: 'digg_count', type: FieldType.Number, title: t('digg_count') },
        { key: 'comment_count', type: FieldType.Number, title: t('comment_count') },
        { key: 'collect_count', type: FieldType.Number, title: t('collect_count') },
        { key: 'share_count', type: FieldType.Number, title: t('share_count') },
        { key: 'duration_seconds', type: FieldType.Number, title: t('duration_seconds') },
        { key: 'content_url', type: FieldType.Text, title: t('content_url') },
        { key: 'cover_url', type: FieldType.Text, title: t('cover_url') },
        {
          key: 'fetched_at',
          type: FieldType.Text,
          title: t('fetched_at'),
        },
    ]
  }
    
  },
  // formItemParams 为运行时传入的字段参数，对应字段配置里的 formItems （如引用的依赖字段）
execute: async (context: any, formItemParams: any) => {
  const { videoUrl } = formItemParams;
  

  // 日志工具
  const debugLog = (arg: any) => {
    console.log(JSON.stringify({
      timestamp: new Date().toISOString(),
      ...arg
    }));
  };



  try {

    let toolId: string;
    let toolArgs: Record<string, string>;

   toolId = 'action.scrapecreators-tiktok-video';
      toolArgs = { url: videoUrl };

      
      const requestBody = {
        name: 'execute_tools',
        arguments: { toolId, arguments: toolArgs }
      };

    console.log('===请求参数===', JSON.stringify(requestBody, null, 2));

    const resp = await context.fetch(
      'https://token.yishangcloud.cn/api/super-link/tool-calls',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      },
      'auth_id'
    );
    

    const data: any = await resp.json();
    console.log(data);
    if (!resp.ok) {
      if (data.success === false) {
        throw new Error(data.message || data)
      } else {
        throw new Error(data.error.message || data.message)
      }
    }
    
     if(data.data.status==="failed"){
        throw new Error(data.data.error.message)
      }

    return {
      code: FieldExecuteCode.Success,
      data: {
          id: `${Math.random()}`,
          aweme_id: data.data.result.value.aweme_detail.aweme_id,
          nickname: data.data.result.value.aweme_detail.author?.nickname ?? null,
          unique_id: data.data.result.value.aweme_detail.author?.unique_id ?? null,
          uid: data.data.result.value.aweme_detail.author?.uid ?? null,
          desc: data.data.result.value.aweme_detail.desc ?? '',
          hashtags: [...new Set(
            (data.data.result.value.aweme_detail.text_extra ?? [])
              .map(item => item.hashtag_name)
              .filter(Boolean)
          )].map(name => `#${name}`).join(' '),
          play_count: data.data.result.value.aweme_detail.statistics?.play_count ?? null,
          digg_count: data.data.result.value.aweme_detail.statistics?.digg_count ?? null,
          comment_count: data.data.result.value.aweme_detail.statistics?.comment_count ?? null,
          collect_count: data.data.result.value.aweme_detail.statistics?.collect_count ?? null,
          share_count: data.data.result.value.aweme_detail.statistics?.share_count ?? null,
          duration_seconds: data.data.result.value.aweme_detail.video?.duration != null
            ? data.data.result.value.aweme_detail.video.duration / 1000
            : null,
          content_url: data.data.result.value.aweme_detail.url || videoUrl,
          cover_url: data.data.result.value.aweme_detail.video?.cover?.url_list?.[0] ?? null,
          
          fetched_at: new Date().toLocaleString('zh-CN',{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).replace(/\//g,'/').replace(/\s+/,' ').replace(/:/,':'),
      },
    };
  } catch (err: any) {
    let errMsg = String(err?.message || err);
    errMsg = errMsg.replace(/\s*[Rr]equest id: .*$/, '');
    console.log(errMsg);

    if (errMsg.includes('令牌额度已用尽') || errMsg.includes('quota') || errMsg.includes('额度')) {
      return { code: FieldExecuteCode.QuotaExhausted };
    }
    if (errMsg.includes('gemini image generation failed') || errMsg.includes('当前分组上游负载已饱和') || errMsg.includes('request') || errMsg.includes("google gemini timeout") || errMsg.includes('官方超时')) {
      return { code: FieldExecuteCode.Error, errorMessage: 'error3' };
    }
    if (errMsg.includes('无效的令牌')) {
      return { code: FieldExecuteCode.AuthorizationError };
    }

    return {
      code: FieldExecuteCode.Error,
      extra: { errorMessage: errMsg }
    };
  }
}
});
export default fieldDecoratorKit;
