import { FieldType, fieldDecoratorKit, FormItemComponent, FieldExecuteCode, AuthorizationType } from 'dingtalk-docs-cool-app';


const { t } = fieldDecoratorKit;

// 通过addDomainList添加请求接口的域名
fieldDecoratorKit.setDomainList(['api.exchangerate-api.com','token.yishangcloud.cn','open.feishu.cn','pay.xunkecloud.cn']);

fieldDecoratorKit.setDecorator({
  name: '小红书笔记详情采集',
  // 定义AI 字段的i18n语言资源
  i18nMap: {
    'zh-CN': {
        "noteUrl": "笔记链接",
"note_id": "笔记ID",
"title": "笔记标题",
"desc": "笔记正文",
"nickname": "作者昵称",
"red_id": "小红书号",
"user_id": "作者ID",
"avatar_url": "作者头像",
"type": "内容类型",
"hashtags": "话题标签",
"liked_count": "点赞数",
"comments_count": "评论数",
"collected_count": "收藏数",
"shared_count": "分享数",
"view_count": "浏览数",
"cover_url": "封面图",
"image_urls": "图片链接",
"original_image_urls": "原图链接",
"content_url": "内容链接",
"publish_time": "发布时间",
"ip_location": "IP属地",
"fetched_at": "提取时间"
      }

,
      'en-US': {
    "noteUrl": "Note link",
    "note_id": "Note ID",
    "title": "Note title",
    "desc": "Note description",
    "nickname": "Author nickname",
    "red_id": "Xiaohongshu ID",
    "user_id": "Author ID",
    "avatar_url": "Author avatar",
    "type": "Content type",
    "hashtags": "Hashtags",
    "liked_count": "Liked count",
    "comments_count": "Comments count",
    "collected_count": "Collected count",
    "shared_count": "Shared count",
    "view_count": "View count",
    "cover_url": "Cover image",
    "image_urls": "Image links",
    "original_image_urls": "Original image links",
    "content_url": "Content link",
    "publish_time": "Publish time",
    "ip_location": "IP location",
    "fetched_at": "Fetch time"
}




,
      'ja-JP': {
    "noteUrl": "ノートリンク",
    "note_id": "ノートID",
    "title": "ノートタイトル",
    "desc": "ノート本文",
    "nickname": "作者ニックネーム",
    "red_id": "小红书ID",
    "user_id": "作者ID",
    "avatar_url": "作者アバター",
    "type": "コンテンツ種別",
    "hashtags": "ハッシュタグ",
    "liked_count": "いいね数",
    "comments_count": "コメント数",
    "collected_count": "コレクション数",
    "shared_count": "シェア数",
    "view_count": "閲覧数",
    "cover_url": "カバー画像",
    "image_urls": "画像リンク",
    "original_image_urls": "オリジナル画像リンク",
    "content_url": "コンテンツリンク",
    "publish_time": "投稿時間",
    "ip_location": "IP所在地",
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
      key: 'noteUrl',
      label: t('noteUrl'),
      component: FormItemComponent.FieldSelect,
      tooltips: {
        title:  '请传入笔记链接'  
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
        light: 'https://lf3-static.bytednsdoc.com/obj/eden-cn/brz_ljhswalryht/ljhwZthlaukjlkulzlp/2026Q4/marketplace_sku_approve/7706727033812012041_image_1%20(3).png',
      },
      properties: [
        {
    key: 'note_id',
    type: FieldType.Text,
    title: t('note_id'),
    primary: true,
  },
  { key: 'title', type: FieldType.Text, title: t('title') },
  { key: 'desc', type: FieldType.Text, title: t('desc') },
  { key: 'nickname', type: FieldType.Text, title: t('nickname') },
  { key: 'red_id', type: FieldType.Text, title: t('red_id') },
  { key: 'user_id', type: FieldType.Text, title: t('user_id') },
  { key: 'avatar_url', type: FieldType.Text, title: t('avatar_url') },
  { key: 'type', type: FieldType.Text, title: t('type') },
  { key: 'hashtags', type: FieldType.Text, title: t('hashtags') },
  { key: 'liked_count', type: FieldType.Number, title: t('liked_count') },
  { key: 'comments_count', type: FieldType.Number, title: t('comments_count') },
  { key: 'collected_count', type: FieldType.Number, title: t('collected_count') },
  { key: 'shared_count', type: FieldType.Number, title: t('shared_count') },
  { key: 'view_count', type: FieldType.Number, title: t('view_count') },
  { key: 'cover_url', type: FieldType.Text, title: t('cover_url') },
  { key: 'image_urls', type: FieldType.Text, title: t('image_urls') },
  {
    key: 'original_image_urls',
    type: FieldType.Text,
    title: t('original_image_urls'),
  },
  { key: 'content_url', type: FieldType.Text, title: t('content_url') },
  { key: 'publish_time', type: FieldType.Text, title: t('publish_time') },
  { key: 'ip_location', type: FieldType.Text, title: t('ip_location') },
    { key: 'fetched_at', type: FieldType.Text, title: t('fetched_at') },
    ]
  }
    
  },
  // formItemParams 为运行时传入的字段参数，对应字段配置里的 formItems （如引用的依赖字段）
execute: async (context: any, formItemParams: any) => {
  const { noteUrl } = formItemParams;
  

  // 日志工具
  const debugLog = (arg: any) => {
    console.log(JSON.stringify({
      timestamp: new Date().toISOString(),
      ...arg
    }));
  };

  async function extractXhsUrl(input: any): Promise<{ noteUrl: string; noteId: string }> {
      // RFC 3986 合法 URL 字符；CJK / 中文标点 / 反引号会自然截断
      const URL_RE = /https?:\/\/[A-Za-z0-9\-._~:/?#[\]@!$&'()*+,;=%]+/g;
      // 两种小红书路径里的 24 位笔记 ID
      const NOTE_ID_RE = /\/(?:explore|discovery\/item)\/([0-9a-z]{24})/i;

      const cleanUrl = (raw: string): string => {
        if (!raw) return '';
        URL_RE.lastIndex = 0;
        const matches: RegExpExecArray[] = [];
        let m: RegExpExecArray | null;
        while ((m = URL_RE.exec(raw)) !== null) matches.push(m);
        if (!matches.length) return '';
        // 优先 xiaohongshu.com 直链；否则取最长候选；两者都已经是字符串，不要再 [0]
        const picked = matches.find(c => /xiaohongshu\.com\//.test(c[0]))?.[0]
          ?? matches.reduce<string>((best, cur) => cur[0].length > best.length ? cur[0] : best, '');
        return picked.replace(/^`+|`+$/g, '');
      };

      const findInNode = (node: any): string => {
        if (!node) return '';
        if (typeof node === 'string') return cleanUrl(node);
        return cleanUrl(String(node.link ?? ''))
          || cleanUrl(String(node.text ?? ''));
      };

      let noteUrl = '';
      if (typeof input === 'string') noteUrl = cleanUrl(input);
      else if (Array.isArray(input)) {
        for (const node of input) {
          noteUrl = findInNode(node);
          if (noteUrl) break;
        }
      } else if (input && typeof input === 'object') {
        noteUrl = findInNode(input);
      }

      let idMatch = noteUrl.match(NOTE_ID_RE);
      if (!idMatch && /xhslink\.cn\//.test(noteUrl)) {
        // 短链：跟随 302 resolve（Base FaaS 域白名单已放行 xhslink.cn）
        // 注意：xhslink 会拦截默认 curl UA，必须带正常浏览器 UA
        // Base FaaS 会自动跟随 302 → 直接给最终 URL（可能被 encode 进登录 redirectPath）
        const BROWSER_UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';
        try {
          const resp: any = await context.fetch(noteUrl, {
            method: 'GET',
            headers: { 'User-Agent': BROWSER_UA, Accept: 'text/html' },
          });
          const finalUrl: string = resp.url
            || resp.headers?.get?.('location')
            || noteUrl;

          // 可能的两种形态：
          //  A) xiaohongshu.com/explore/<24位id>...                 ← 直链
          //  B) xiaohongshu.com/login?redirectPath=<urlencode的直链> ← encode 进 query
          // 正则在 encode 串上不工作，先把 redirectPath 解出来再匹配
          const loginRedirect = finalUrl.match(/[?&]redirectPath=([^&]+)/);
          const candidateUrls = [finalUrl];
          if (loginRedirect) candidateUrls.push(decodeURIComponent(loginRedirect[1]));

          for (const candidate of candidateUrls) {
            idMatch = candidate.match(NOTE_ID_RE);
            if (idMatch) {
              noteUrl = candidate;
              break;
            }
          }
        } catch (err) {
          debugLog({ '===短链 resolve 异常===': noteUrl, error: String(err) });
        }
      }

      return { noteUrl, noteId: idMatch ? idMatch[1] : '' };
    }

  // 时间格式化：支持秒级/毫秒级时间戳、时间字符串、Date，非法值返回 null
  const formatTime = (value: any): string | null => {
    if (value === null || value === undefined || value === '') return null;
    const raw = typeof value === 'string' && /^\d+$/.test(value.trim())
      ? Number(value)
      : value;
    const date = typeof raw === 'number'
      ? new Date(raw < 1e12 ? raw * 1000 : raw)
      : new Date(raw);
    if (Number.isNaN(date.getTime())) return null;
    return date.toLocaleString('zh-CN', {
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit'
    });
  };


  try {

    const { noteUrl: noteUrlInfo, noteId } = await extractXhsUrl(noteUrl);

      if (!noteUrlInfo) {
        debugLog({ '===noteUrl为空===': true });
        return {
          code: FieldExecuteCode.Error,
        };
      }

      let toolId: string;
      let toolArgs: Record<string, string>;

      toolId = 'action.tikhub.xhs-note-detail';
      toolArgs = { share_text: noteId };



      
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


      const note = data.data.result.value.data[0].note_list[0];
      if (!note) throw new Error('未获取到笔记数据');
      const user = note.user;
    return {
      code: FieldExecuteCode.Success,
      data: {
          id: `${Math.random()}`,
          note_id: note.id ?? '',
          title: note.title ?? '',
          desc: note.desc ?? '',
          nickname: user.nickname ?? '',
          red_id: user.red_id ?? '',
          user_id: user.id ?? '',
          avatar_url: user.image ?? '',
          type: note.type ?? '',
          hashtags: (note.hash_tag ?? [])
            .map((item: any) => item?.name)
            .filter(Boolean)
            .map((name: any) => '#' + name)
            .join(' '),
          liked_count: note.liked_count ?? null,
          comments_count: note.comments_count ?? null,
          collected_count: note.collected_count ?? null,
          shared_count: note.shared_count ?? null,
          view_count: note.view_count ?? null,
          cover_url: note.images_list?.[0]?.url ?? '',
          image_urls: (note.images_list ?? [])
            .map((item: any) => item?.url)
            .filter(Boolean)
            .join(','),
          original_image_urls: (note.images_list ?? [])
            .map((item: any) => item?.original)
            .filter(Boolean)
            .join(','),
          content_url: note.share_info?.link ?? '',
          publish_time: formatTime(note.time),
          ip_location: note.ip_location ?? '',
          fetched_at: formatTime(new Date()),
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
