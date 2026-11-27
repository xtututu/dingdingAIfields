import { FieldType, fieldDecoratorKit, FormItemComponent, FieldExecuteCode, AuthorizationType } from 'dingtalk-docs-cool-app';


const { t } = fieldDecoratorKit;

// 通过addDomainList添加请求接口的域名
fieldDecoratorKit.setDomainList(['api.exchangerate-api.com','token.yishangcloud.cn','open.feishu.cn','pay.xunkecloud.cn']);

fieldDecoratorKit.setDecorator({
  name: '小红书博主详情采集',
  // 定义AI 字段的i18n语言资源
  i18nMap: {
    'zh-CN': {
         "userUrl": "用户链接",
        "user_id": "作者ID",
        "platform": "平台",
        "nickname": "作者昵称",
        "red_id": "小红书号",
        "desc": "个人简介",
        "avatar_url": "作者头像",
        "banner_url": "主页背景图",
        "fans": "粉丝数",
        "follows": "关注数",
        "liked": "获赞数",
        "collected": "被收藏数",
        "interaction_count": "获赞与收藏总数",
        "posted": "发布笔记数",
        "location": "个人资料所在地",
        "ip_location": "IP属地",
        "tags": "个人标签",
        "college_name": "学校名称",
        "enrollment_year": "入学年份",
        "verified": "官方认证状态",
        "profile_url": "返回的博主主页链接",
        "fetched_at": "提取时间"
      }

,
      'en-US': {
    "userUrl": "User link",
    "user_id": "Author ID",
    "platform": "Platform",
    "nickname": "Author nickname",
    "red_id": "Xiaohongshu ID",
    "desc": "Bio",
    "avatar_url": "Author avatar",
    "banner_url": "Profile banner",
    "fans": "Follower count",
    "follows": "Following count",
    "liked": "Likes received",
    "collected": "Collections received",
    "interaction_count": "Total likes & collections",
    "posted": "Published notes count",
    "location": "Profile location",
    "ip_location": "IP location",
    "tags": "Personal tags",
    "college_name": "College name",
    "enrollment_year": "Enrollment year",
    "verified": "Verification status",
    "profile_url": "Creator profile link",
    "fetched_at": "Fetch time"
}

,
      'ja-JP': {
    "userUrl": "ユーザーリンク",
    "user_id": "作者ID",
    "platform": "プラットフォーム",
    "nickname": "作者ニックネーム",
    "red_id": "小红书ID",
    "desc": "自己紹介",
    "avatar_url": "作者アバター",
    "banner_url": "プロフィール背景画像",
    "fans": "フォロワー数",
    "follows": "フォロー数",
    "liked": "獲得いいね数",
    "collected": "獲得コレクション数",
    "interaction_count": "いいね・コレクション合計数",
    "posted": "投稿ノート数",
    "location": "プロフィール記載所在地",
    "ip_location": "IP所在地",
    "tags": "個人タグ",
    "college_name": "学校名",
    "enrollment_year": "入学年",
    "verified": "認証ステータス",
    "profile_url": "ブロガープロフィールリンク",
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
      key: 'userUrl',
      label: t('userUrl'),
      component: FormItemComponent.FieldSelect,
      tooltips: {
        title:  '请传入用户链接'  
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
    key: 'user_id',
    type: FieldType.Text,
    title: t('user_id'),
    primary: true,
  },
  { key: 'platform', type: FieldType.Text, title: t('platform') },
  { key: 'nickname', type: FieldType.Text, title: t('nickname') },
  { key: 'red_id', type: FieldType.Text, title: t('red_id') },
  { key: 'desc', type: FieldType.Text, title: t('desc') },
  { key: 'avatar_url', type: FieldType.Text, title: t('avatar_url') },
  { key: 'banner_url', type: FieldType.Text, title: t('banner_url') },
  { key: 'fans', type: FieldType.Number, title: t('fans') },
  { key: 'follows', type: FieldType.Number, title: t('follows') },
  { key: 'liked', type: FieldType.Number, title: t('liked') },
  { key: 'collected', type: FieldType.Number, title: t('collected') },
  {
    key: 'interaction_count',
    type: FieldType.Number,
    title: t('interaction_count'),
  },
  { key: 'posted', type: FieldType.Number, title: t('posted') },
  { key: 'location', type: FieldType.Text, title: t('location') },
  { key: 'ip_location', type: FieldType.Text, title: t('ip_location') },
  { key: 'tags', type: FieldType.Text, title: t('tags') },
  { key: 'college_name', type: FieldType.Text, title: t('college_name') },
  {
    key: 'enrollment_year',
    type: FieldType.Number,
    title: t('enrollment_year'),
  },
  { key: 'verified', type: FieldType.Text, title: t('verified') },
  { key: 'profile_url', type: FieldType.Text, title: t('profile_url') },
  { key: 'fetched_at', type: FieldType.Text, title: t('fetched_at') },
    ]
  }
    
  },
  // formItemParams 为运行时传入的字段参数，对应字段配置里的 formItems （如引用的依赖字段）
execute: async (context: any, formItemParams: any) => {
  const { userUrl } = formItemParams;
  

  // 日志工具
  const debugLog = (arg: any) => {
    console.log(JSON.stringify({
      timestamp: new Date().toISOString(),
      ...arg
    }));
  };

    function extractXhsUrl(input) {
        const items = Array.isArray(input) ? input : [input];

        for (const item of items) {
          const candidates =
            typeof item === 'string'
              ? [item]
              : [item?.text, item?.link];

          for (const value of candidates) {
            if (typeof value !== 'string') continue;

            // 只匹配小红书域名，跳过错误的 http://@分享文案。
            const matched = value.match(
              /https?:\/\/(?:www\.)?(?:xiaohongshu\.com|xhslink\.com|xhslink\.cn)(?=\/|[?#]|$)[^\s<>"'“”]*/i
            );

            if (matched) {
              return matched[0].replace(/[，。！？、）)】]+$/, '');
            }
          }
        }

        throw new Error('输入内容中没有找到有效的小红书链接');
    }
  
    async function getXhsUserId(input, context) {
  let url = new URL(extractXhsUrl(input));

  const allowedHosts = new Set([
    'xiaohongshu.com',
    'www.xiaohongshu.com',
    'xhslink.com',
    'www.xhslink.com',
    'xhslink.cn',
    'www.xhslink.cn',
  ]);

  for (let i = 0; i < 5; i++) {
    if (
      !['http:', 'https:'].includes(url.protocol) ||
      !allowedHosts.has(url.hostname) ||
      url.username ||
      url.password ||
      url.port
    ) {
      throw new Error('不支持的链接地址');
    }

    const userId = url.pathname.match(
      /^\/user\/profile\/([a-f0-9]{24})(?:\/|$)/i
    )?.[1];

    if (userId) return userId;

    // 小红书短链接不需要迅客令牌，不传 auth_id_1。
    const response = await context.fetch(url.toString(), {
      method: 'GET',
      redirect: 'manual',
    });

    // 兼容 Headers 对象和普通 headers 对象。
    const headers = response.headers;
    const location =
      typeof headers?.get === 'function'
        ? headers.get('location')
        : headers?.location ?? headers?.Location;

    if (
      ![301, 302, 303, 307, 308].includes(response.status) ||
      !location
    ) {
      throw new Error(
        `无法读取短链接跳转地址，HTTP ${response.status}`
      );
    }

    url = new URL(location, url);
  }

  throw new Error('跳转次数过多，未找到用户ID');
}

  try {



        const userUrlInfo = extractXhsUrl(userUrl);

      const userId = await getXhsUserId(userUrlInfo, context);
    let toolId: string;
    let toolArgs: Record<string, string>;

      toolId = 'action.tikhub.xhs-user-info';
      toolArgs = { user_id: userId };



      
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


      const profile: typeof data.data.result.value & {
        college_info?: {
          college_name?: string | null;
          enrollment_year?: number | null;
        } | null;
      } = data.data.result.value;
    return {
      code: FieldExecuteCode.Success,
      data: {
          id: `${Math.random()}`,
          user_id: profile.userid,
          nickname: profile.nickname,
          red_id: profile.red_id,
          desc: profile.desc,
          avatar_url: profile.imageb || profile.images || '',
          banner_url: profile.banner_info?.image ?? '',
          fans: profile.fans ?? null,
          follows: profile.follows ?? null,
          liked: profile.liked ?? null,
          collected: profile.collected ?? null,
          interaction_count: (profile.interactions ?? []).find(item => item.type === 'interaction')?.count ?? null,
          posted: profile.note_num_stat?.posted ?? profile.ndiscovery ?? null,
          location: profile.location ?? '',
          ip_location: profile.ip_location ?? '',
          tags: (profile.tags ?? []).map(item => item.name).filter(Boolean).join('、'),
          college_name: profile.college_info?.college_name ?? '',
          enrollment_year: profile.college_info?.enrollment_year ?? null,
          verified: profile.red_official_verified === true ? '已认证' : profile.red_official_verified === false ? '未认证' : '未知',
          profile_url: profile.share_link ?? '',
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
