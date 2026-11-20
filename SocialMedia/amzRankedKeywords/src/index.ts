import { FieldType, fieldDecoratorKit, FormItemComponent, FieldExecuteCode, AuthorizationType } from 'dingtalk-docs-cool-app';


const { t } = fieldDecoratorKit;

// 通过addDomainList添加请求接口的域名
fieldDecoratorKit.setDomainList(['api.exchangerate-api.com','token.yishangcloud.cn','open.feishu.cn','pay.xunkecloud.cn']);

fieldDecoratorKit.setDecorator({
  name: '亚马逊商品关键词排名采集',
  // 定义AI 字段的i18n语言资源
  i18nMap: {
    'zh-CN': {
        "asin": "商品ASIN",
        "market": "搜索站点",
        "limit": "搜索关键词数量",
        "se_type": "搜索平台",
        "language_code": "语言代码",
        "location_code": "地区代码",
        "items_count": "本次返回关键词数量",
        "total_count": "匹配关键词总数量",
        "keywords": "全部关键词",
        "keyword_details": "关键词搜索量与排名详情",
        "fetched_at": "获取时间"
      },
      'en-US': {
        "asin": "Product ASIN",
        "market": "Search Marketplace",
        "limit": "Keyword Search Limit",
        "se_type": "Search Engine Type",
        "language_code": "Language Code",
        "location_code": "Location Code",
        "items_count": "Returned Keyword Count",
        "total_count": "Total Matched Keyword Count",
        "keywords": "All Keywords",
        "keyword_details": "Keyword Search Volume & Ranking Details",
        "fetched_at": "Fetched Time"
        
      },
      'ja-JP': {
        "asin": "商品ASIN",
        "market": "検索マーケットプレイス",
        "limit": "キーワード取得上限数",
        "se_type": "検索プラットフォーム種別",
        "language_code": "言語コード",
        "location_code": "地域コード",
        "items_count": "今回返却キーワード数",
        "total_count": "一致キーワード総数",
        "keywords": "全キーワード",
        "keyword_details": "キーワード検索ボリューム・ランキング詳細",
        "fetched_at": "取得時間"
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
      key: 'asin',
      label: t('asin'),
      component: FormItemComponent.FieldSelect,
      tooltips: {
        title:  '请传入亚马逊商品ASIN'  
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
    {
      key: 'limit',
      label: t('limit'),
      component: FormItemComponent.SingleSelect,
      props: {
        defaultValue: "20",
        options: [
          { title: "20", key: "20" },
          { title: "40", key: "40" }, 
          { title: "60", key: "60" },   
          { title: "80", key: "80" }, 
          { title: "100", key: "100" }, 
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
          key: 'asin',
          type: FieldType.Text,
          title: t('asin'),
          primary: true,
        },
        {
          key: 'se_type',
          type: FieldType.Text,
          title: t('se_type'),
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
          key: 'items_count',
          type: FieldType.Number,
          title: t('items_count'),
        },
        {
          key: 'total_count',
          type: FieldType.Number,
          title: t('total_count'),
        },
        {
          key: 'keywords',
          type: FieldType.Text,
          title: t('keywords'),
        },
        {
          key: 'keyword_details',
          type: FieldType.Text,
          title: t('keyword_details'),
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
  const { asin,market,limit } = formItemParams;
  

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

      toolId = 'action.dataforseo-amazon-ranked-keywords';
      toolArgs = { asin: asin, market: market, limit: Number(limit),offset: 0 };



      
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
      const items = result?.items ?? [];

      if (data.data.status !== 'succeeded' || !items.length) {
        return null;
      }

      // 复制后按搜索量从高到低排列，不修改原始响应
      const sortedItems = [...items].sort(
        (a, b) =>
          (b.keyword_data?.keyword_info?.search_volume ?? -1) -
          (a.keyword_data?.keyword_info?.search_volume ?? -1)
      );


    return {
      code: FieldExecuteCode.Success,
      data: {
          id: `${Math.random()}`,
          asin: result.asin ?? '',
          se_type: result.se_type ?? '',
          language_code: result.language_code ?? '',
          location_code: result.location_code ?? null,
          items_count: result.items_count ?? items.length,
          total_count: result.total_count ?? null,
          keywords: [...new Set(
            sortedItems
              .map(item => item.keyword_data?.keyword)
              .filter(Boolean)
          )].join('、'),
          keyword_details: sortedItems.map(item => {
            const keyword = item.keyword_data;
            const info = keyword?.keyword_info;
            const ranked = item.ranked_serp_element;
            const product = ranked?.serp_item;

            return [
              `关键词：${keyword?.keyword ?? ''}`,
              `搜索量估值：${info?.search_volume ?? '暂无数据'}`,
              `自然排名：${
                product?.type === 'amazon_serp'
                  ? product.rank_group ?? '暂无数据'
                  : '不适用'
              }；绝对排名：${product?.rank_absolute ?? '暂无数据'}`,
              `搜索结果数：${ranked?.se_results_count ?? '暂无数据'}`,
              `商品价格：${
                product?.price_from != null
                  ? `${product.price_from} ${product.currency ?? ''}`
                  : '暂无数据'
              }`,
              `搜索量更新时间：${info?.last_updated_time ?? ''}`,
              `排名更新时间：${ranked?.last_updated_time ?? ''}`,
            ].join('\n');
          }).join('\n\n'),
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
