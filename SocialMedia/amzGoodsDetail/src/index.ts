import { FieldType, fieldDecoratorKit, FormItemComponent, FieldExecuteCode, AuthorizationType } from 'dingtalk-docs-cool-app';


const { t } = fieldDecoratorKit;

// 通过addDomainList添加请求接口的域名
fieldDecoratorKit.setDomainList(['api.exchangerate-api.com','token.yishangcloud.cn','open.feishu.cn','pay.xunkecloud.cn']);

fieldDecoratorKit.setDecorator({
  name: '亚马逊商品数据采集',
  // 定义AI 字段的i18n语言资源
  i18nMap: {
    'zh-CN': {
        "productUrl": "输入的商品链接",
        "marketplace": "所属站点",
        "asin": "商品ASIN",
        "parent_asin": "父商品ASIN",
        "title": "商品标题",
        "brand": "商品品牌",
        "final_price": "当前售价",
        "initial_price": "原价",
        "discount": "折扣",
        "currency": "价格币种",
        "rating": "商品评分",
        "reviews_count": "商品评价数",
        "availability": "库存状态",
        "badge": "商品促销标签",
        "seller_id": "卖家ID",
        "seller_name": "卖家名称",
        "seller_url": "卖家主页链接",
        "number_of_sellers": "卖家数量",
        "url": "商品链接",
        "image_url": "商品主图",
        "images": "全部商品图片链接",
        "images_count": "商品图片数量",
        "description": "商品描述",
        "features": "商品卖点",
        "variations": "商品变体",
        "delivery": "配送说明",
        "fetched_at": "抓取时间"
      },
      'en-US': {
        "productUrl": "Input product link",
        "marketplace": "Marketplace",
        "asin": "Product ASIN",
        "parent_asin": "Parent product ASIN",
        "title": "Product title",
        "brand": "Product brand",
        "final_price": "Current selling price",
        "initial_price": "Original price",
        "discount": "Discount",
        "currency": "Price currency",
        "rating": "Product rating",
        "reviews_count": "Review count",
        "availability": "Stock status",
        "badge": "Promotional badge",
        "seller_id": "Seller ID",
        "seller_name": "Seller name",
        "seller_url": "Seller homepage link",
        "number_of_sellers": "Number of sellers",
        "url": "Product link",
        "image_url": "Main product image",
        "images": "All product image links",
        "images_count": "Product image count",
        "description": "Product description",
        "features": "Product highlights",
        "variations": "Product variations",
        "delivery": "Delivery information",
        "fetched_at": "Fetch time"
      },
      'ja-JP': {
        "productUrl": "入力商品リンク",
        "marketplace": "Marketplace",
        "asin": "商品ASIN",
        "parent_asin": "親商品ASIN",
        "title": "商品タイトル",
        "brand": "商品ブランド",
        "final_price": "現在販売価格",
        "initial_price": "定価",
        "discount": "割引",
        "currency": "通貨単位",
        "rating": "商品評価",
        "reviews_count": "レビュー数",
        "availability": "在庫状況",
        "badge": "プロモーションラベル",
        "seller_id": "販売者ID",
        "seller_name": "販売者名",
        "seller_url": "販売者ホームリンク",
        "number_of_sellers": "販売者数",
        "url": "商品リンク",
        "image_url": "商品メイン画像",
        "images": "全商品画像リンク",
        "images_count": "商品画像枚数",
        "description": "商品説明",
        "features": "商品特長",
        "variations": "商品バリエーション",
        "delivery": "配送案内",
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
      key: 'productUrl',
      label: t('productUrl'),
      component: FormItemComponent.FieldSelect,
      tooltips: {
        title:  '请传入亚马逊商品链接'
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
        light: 'https://lf3-static.bytednsdoc.com/obj/eden-cn/brz_ljhswalryht/ljhwZthlaukjlkulzlp/2026Q4/marketplace_sku_approve/7709781403617037587_image_1%20(5).png',
      },
      properties: [
        { key: 'asin', type: FieldType.Text, title: t('asin'), primary: true },
        { key: 'marketplace', type: FieldType.Text, title: t('marketplace') },
        { key: 'parent_asin', type: FieldType.Text, title: t('parent_asin') },
        { key: 'title', type: FieldType.Text, title: t('title') },
        { key: 'brand', type: FieldType.Text, title: t('brand') },
        { key: 'final_price', type: FieldType.Number, title: t('final_price') },
        { key: 'initial_price', type: FieldType.Number, title: t('initial_price') },
        { key: 'discount', type: FieldType.Text, title: t('discount') },
        { key: 'currency', type: FieldType.Text, title: t('currency') },
        { key: 'rating', type: FieldType.Number, title: t('rating') },
        {
          key: 'reviews_count',
          type: FieldType.Number,
          title: t('reviews_count')
        },
        { key: 'availability', type: FieldType.Text, title: t('availability') },
        { key: 'badge', type: FieldType.Text, title: t('badge') },
        { key: 'seller_id', type: FieldType.Text, title: t('seller_id') },
        { key: 'seller_name', type: FieldType.Text, title: t('seller_name') },
        { key: 'seller_url', type: FieldType.Text, title: t('seller_url') },
        {
          key: 'number_of_sellers',
          type: FieldType.Number,
          title: t('number_of_sellers')
        },
        { key: 'url', type: FieldType.Text, title: t('url') },
        { key: 'image_url', type: FieldType.Text, title: t('image_url') },
        { key: 'images', type: FieldType.Text, title: t('images') },
        {
          key: 'images_count',
          type: FieldType.Number,
          title: t('images_count')
        },
        { key: 'description', type: FieldType.Text, title: t('description') },
        { key: 'features', type: FieldType.Text, title: t('features') },
        { key: 'variations', type: FieldType.Text, title: t('variations') },
        { key: 'delivery', type: FieldType.Text, title: t('delivery') },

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
  const { productUrl } = formItemParams;
  console.log(productUrl);
  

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

      toolId = 'action.brightdata-amazon-global-product';
      toolArgs = { url: productUrl };
      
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


     const product = data.data.result.value[0];

      const domain = new URL(
        product.domain || product.url || product.input.url
      ).hostname.toLowerCase().replace(/^www\./, '');

      const marketplaceMap: Record<string, string> = {
        'amazon.com': '美国站',
        'amazon.ca': '加拿大站',
        'amazon.com.mx': '墨西哥站',
        'amazon.com.br': '巴西站',
        'amazon.co.uk': '英国站',
        'amazon.de': '德国站',
        'amazon.fr': '法国站',
        'amazon.it': '意大利站',
        'amazon.es': '西班牙站',
        'amazon.nl': '荷兰站',
        'amazon.se': '瑞典站',
        'amazon.pl': '波兰站',
        'amazon.com.be': '比利时站',
        'amazon.ie': '爱尔兰站',
        'amazon.co.jp': '日本站',
        'amazon.in': '印度站',
        'amazon.com.au': '澳大利亚站',
        'amazon.sg': '新加坡站',
        'amazon.ae': '阿联酋站',
        'amazon.sa': '沙特站',
        'amazon.eg': '埃及站',
        'amazon.com.tr': '土耳其站',
        'amazon.co.za': '南非站'
      };


    return {
      code: FieldExecuteCode.Success,
      data: {
          id: `${Math.random()}`,
          asin: product.asin ?? '',
          marketplace: marketplaceMap[domain] ?? domain,
          parent_asin: data.data.result.value[0].parent_asin ?? '',
          title: data.data.result.value[0].title ?? '',
          brand: data.data.result.value[0].brand ?? '',
          final_price: Number(data.data.result.value[0].final_price ?? ''),
          initial_price: Number(data.data.result.value[0].initial_price ?? ''),
          discount: data.data.result.value[0].discount ?? '',
          currency: data.data.result.value[0].currency ?? '',
          rating: Number(data.data.result.value[0].rating ?? ''),
          reviews_count: data.data.result.value[0].reviews_count ?? null,
          availability: data.data.result.value[0].availability ?? '',
          badge: data.data.result.value[0].badge ?? '',
          seller_id: data.data.result.value[0].seller_id ?? '',
          seller_name: data.data.result.value[0].seller_name ?? '',
          seller_url: data.data.result.value[0].seller_url ?? '',
          number_of_sellers: data.data.result.value[0].number_of_sellers ?? null,
          url: data.data.result.value[0].url ?? '',
          image_url: data.data.result.value[0].image_url ?? '',
          images: [
            ...new Set(
              (data.data.result.value[0].images ?? []).filter(Boolean)
            )
          ].join(','),
          images_count: data.data.result.value[0].images_count ?? null,
          description: data.data.result.value[0].description ?? '',
          features: (data.data.result.value[0].features ?? [])
            .filter(Boolean)
            .join('\n'),
          variations: (data.data.result.value[0].variations ?? [])
            .map((item: any) =>
              [
                item.name,
                item.asin ? `ASIN：${item.asin}` : '',
                item.price != null
                  ? `价格：${item.price}${item.currency ? ` ${item.currency}` : ''}`
                  : ''
              ]
                .filter(Boolean)
                .join('；')
            )
            .join('\n'),
          delivery: (data.data.result.value[0].delivery ?? [])
            .filter(Boolean)
            .join('\n'),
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
