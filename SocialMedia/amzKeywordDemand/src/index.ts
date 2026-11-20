import { FieldType, fieldDecoratorKit, FormItemComponent, FieldExecuteCode, AuthorizationType } from 'dingtalk-docs-cool-app';


const { t } = fieldDecoratorKit;

// 通过addDomainList添加请求接口的域名
fieldDecoratorKit.setDomainList(['api.exchangerate-api.com','token.yishangcloud.cn','open.feishu.cn','pay.xunkecloud.cn']);

fieldDecoratorKit.setDecorator({
  name: '亚马逊关键词搜索量采集',
  // 定义AI 字段的i18n语言资源
  i18nMap: {
    'zh-CN': {
        "keyword": "输入关键词",
        "market": "亚马逊站点",
        "search_volume": "搜索量",
        "language_code": "语言代码",
        "location_code": "地区代码",
        "fetched_at": "获取时间",
        "se_type": "搜索平台"
      },
      'en-US': {
        "keyword": "Input Keyword",
        "market": "Amazon Marketplace",
        "search_volume": "Search Volume",
        "language_code": "Language Code",
        "location_code": "Location Code",
        "fetched_at": "Fetched Time",
        "se_type": "Search Platform"
      },
      'ja-JP': {
        "keyword": "入力キーワード",
        "market": "Amazonマーケットプレイス",
        "search_volume": "検索ボリューム",
        "language_code": "言語コード",
        "location_code": "地域コード",
        "fetched_at": "取得時間",
        "se_type": "検索プラットフォーム"
      },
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
      key: 'keyword',
      label: t('keyword'),
      component: FormItemComponent.FieldSelect,
      tooltips: {
        title:  '请传入亚马逊关键词'  
      },
      props: {
        mode: 'single',
        supportTypes: [FieldType.Text],
      },
      validator: {
        required: true,
      }
    },
    {
      key: 'market',
      label: t('market'),
      component: FormItemComponent.SingleSelect,
      props: {
        defaultValue: 'US',
        options: [
          { title: '美国', key: 'US' },
          { title: '英国', key: 'GB' }, 
          { title: '德国', key: 'DE' }, 
          { title: '法国', key: 'FR' }, 
          { title: '意大利', key: 'IT' }, 
          { title: '西班牙', key: 'ES' }, 
          { title: '加拿大', key: 'CA' },
          { title: '墨西哥', key: 'MX' }, 
          { title: '澳大利亚', key: 'AU' }, 
          { title: '印度', key: 'IN' }, 
          { title: '荷兰', key: 'NL' }, 
          { title: '新加坡', key: 'SG' }, 
          { title: '阿联酋', key: 'AE' }, 
          { title: '沙特', key: 'SA' }, 
          { title: '埃及', key: 'EG' }, 
          { title: '奥地利', key: 'AT' }, 
        ]
      },
      validator: {
        required: true,
      },
    },
  ],
  // 定义AI 字段的返回结果类型
  resultType: {
    type: FieldType.Object,
     extra: {
      icon: {
        light: 'https://lf3-static.bytednsdoc.com/obj/eden-cn/brz_ljhswalryht/ljhwZthlaukjlkulzlp/2026Q4/marketplace_sku_approve/7709781403617037587_image_1%20(5).png',
      },
      properties: [
        {
          key: 'keyword',
          type: FieldType.Text,
          title: t('keyword'),
          primary: true,
        },
        {
          key: 'se_type',
          type: FieldType.Text,
          title: t('se_type'),
        },
        {
          key: 'search_volume',
          type: FieldType.Number,
          title: t('search_volume'),
        },
        {
          key: 'language_code',
          type: FieldType.Text,
          title: t('language_code'),
        },
        {
          key: 'location_code',
          type: FieldType.Number,
          title: t('location_code'),
        },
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
  const { keyword,market } = formItemParams;
  

  // 日志工具
  const debugLog = (arg: any) => {
    console.log(JSON.stringify({
      timestamp: new Date().toISOString(),
      ...arg
    }));
  };


  try {

     let toolId: string;
      let toolArgs: Record<string, any>;

      toolId = 'action.dataforseo-amazon-keyword-demand';
      const normalizedKeyword = typeof keyword === 'string'
        ? keyword
        : Array.isArray(keyword)
          ? keyword || ''
          : String(keyword ?? '');
      const marketCode = typeof market === 'string'
        ? market
        : (market as any)?.value ?? String(market ?? '');
      toolArgs = { keywords: [normalizedKeyword], market: marketCode };

      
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


    const result = data.data.result?.value;
      const item = result?.items?.[0];

      if (data.data.status !== 'succeeded' || !item) {
        return null;
      }



    return {
      code: FieldExecuteCode.Success,
      data: {
          id: `${Math.random()}`,
           keyword: item.keyword ?? '',
          search_volume: item.search_volume ?? null,
          se_type: item.se_type ?? '',
          language_code: result.language_code ?? '',
          location_code: result.location_code ?? null,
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
