var day1 = document.getElementById("day1");
var day2 = document.getElementById("day2");
var day3 = document.getElementById("day3");
var day4 = document.getElementById("day4");
var day5 = document.getElementById("day5");
var day6 = document.getElementById("day6");
var day7 = document.getElementById("day7");
var day8 = document.getElementById("day8");
var day9 = document.getElementById("day9");
var day10 = document.getElementById("day10");
var day11 = document.getElementById("day11");
var day12 = document.getElementById("day12");
var day13 = document.getElementById("day13");
var day14 = document.getElementById("day14");
var day15 = document.getElementById("day15");
var day16 = document.getElementById("day16");
var day17 = document.getElementById("day17");
var day18 = document.getElementById("day18");
var day19 = document.getElementById("day19");
var day20 = document.getElementById("day20");
var back = document.getElementById("back");


day1.style.opacity = 0;
day2.style.display = "none";
day2.style.opacity = 0;
day3.style.display = "none";
day3.style.opacity = 0;
day4.style.display = "none";
day4.style.opacity = 0;
day5.style.display = "none";
day5.style.opacity = 0;
day6.style.display = "none";
day6.style.opacity = 0;
day7.style.display = "none";
day7.style.opacity = 0;
day8.style.display = "none";
day8.style.opacity = 0;
day9.style.display = "none";
day9.style.opacity = 0;
day10.style.display = "none";
day10.style.opacity = 0;
day11.style.display = "none";
day11.style.opacity = 0;
day12.style.display = "none";
day12.style.opacity = 0;
day13.style.display = "none";
day13.style.opacity = 0;
day14.style.display = "none";
day14.style.opacity = 0;
day15.style.display = "none";
day15.style.opacity = 0;
day16.style.display = "none";
day16.style.opacity = 0;
day17.style.display = "none";
day17.style.opacity = 0;
day18.style.display = "none";
day18.style.opacity = 0;
day19.style.display = "none";
day19.style.opacity = 0;
day20.style.display = "none";
day20.style.opacity = 0;

var count = 0;
var i = 0;
var interval = 20;
var small_sum = 0 /*small我给一个上限8 */
var big_sum = 0 /*big我给一个上限3 */

var change = []
const scale = 20
let time = []

for (let i = 0; i < scale; i++){
    change[i] = 0;
    time[i] = 3*i+1
}

let intervalID = setInterval(op_plus, 50);

function daily(inc,inc_exp){
    r = Math.random()
    if (r<0.1){
        var newInc = document.createTextNode('实验服袖口脏:');
        var newInc_exp = document.createTextNode('扔进公共洗衣机，忘穿备用服被导师发现批评。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
    else if (r<0.15){
        var newInc = document.createTextNode('冰箱样品被挪动:');
        var newInc_exp = document.createTextNode('找样品半小时，发现被同门放错层。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
    else if (r<0.20){
        var newInc = document.createTextNode('色谱峰拖尾:');
        var newInc_exp = document.createTextNode('冲洗柱子 30 min，峰形恢复。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
    else if (r<0.25){
        var newInc = document.createTextNode('实验记录本用完:');
        var newInc_exp = document.createTextNode('去领新本，顺手把旧本扫描存档。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
    else if (r<0.30){
        var newInc = document.createTextNode('手套箱滤芯换新:');
        var newInc_exp = document.createTextNode('水氧值降到 0.1 ppm，实验顺手一整天。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
    else if (r<0.35){
        var newInc = document.createTextNode('安全知识竞赛获奖:');
        var newInc_exp = document.createTextNode('你抢答最快，掉落奖励一个急救包。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
    else if (r<0.40){
        var newInc = document.createTextNode('夜班安全巡查:');
        var newInc_exp = document.createTextNode('你发现走廊灭火箱被挡住，及时移开。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
    else if (r<0.45){
        var newInc = document.createTextNode('同门帮你搬钢瓶:');
        var newInc_exp = document.createTextNode('两人合力，轻松到位。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
    else if (r<0.50){
        var newInc = document.createTextNode('你发表了一篇nature:');
        var newInc_exp = document.createTextNode('导师订披萨庆祝，全组干杯。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
    else if (r<0.60){
        var newInc = document.createTextNode('实验室风险排查优秀:');
        var newInc_exp = document.createTextNode('你主动整理台账，学院通报表扬。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
    else if (r<0.65){
        var newInc = document.createTextNode('烘箱门密封圈老化:');
        var newInc_exp = document.createTextNode('温度上不去，你换胶条搞定。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
    else if (r<0.70){
        var newInc = document.createTextNode('量筒摔碎割手指:');
        var newInc_exp = document.createTextNode('足够的san值使你用创可贴包好继续配溶液。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
    else if (r<0.75){
        var newInc = document.createTextNode('实验室天花板漏水:');
        var newInc_exp = document.createTextNode('滴湿实验台，你转移样品，但夜间做实验同学以为有鬼，受到惊吓，休学一年。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
    else if (r<0.80){
        var newInc = document.createTextNode('实验室鼠患咬电线:');
        var newInc_exp = document.createTextNode('你贴上了粘鼠板，换电线后再继续实验。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
    else if (r<0.83){
        var newInc = document.createTextNode('收到导师“早点休息”微信:');
        var newInc_exp = document.createTextNode('凌晨 1 点导师突然发“别熬了”，你瞬间关机，睡到第二天下午 4 点。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
    else if (r<0.87){
        var newInc = document.createTextNode('收到匿名鼓励便利贴:');
        var newInc_exp = document.createTextNode('实验台贴着小纸条“今天也会顺利的！”，san值上升，实验效率上升。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
    else if (r<0.88){
        var newInc = document.createTextNode('热水澡刚好没人排队:');
        var newInc_exp = document.createTextNode('澡堂空荡，水流又大又热，疲惫随蒸汽消散。san值上升。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
    else if (r<0.90){
        var newInc = document.createTextNode('实验室钢瓶检查:');
        var newInc_exp = document.createTextNode('澡你在听过安全教育课后养成了安全检查的意识，定期检查实验室钢瓶使用是否规范，极大的降低了实验风险，获得导师表扬。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
    else if (r<0.92){
        var newInc = document.createTextNode('实验室隐患排查:');
        var newInc_exp = document.createTextNode('你在听过安全教育课后养成了安全检查的意识，某天进行实验室安全隐患排查时，你发现了实验室电路老化与溶剂堆放问题，避免了一起事故，获得学院表扬。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
    else if (r<0.95){
        var newInc = document.createTextNode('急救培训合格:');
        var newInc_exp = document.createTextNode('你参加了急救培训，安全意识进一步提高，师兄师姐做实验的安全感大大提升。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
    else {
        var newInc = document.createTextNode('教授夸你衣服好看');
        var newInc_exp = document.createTextNode('导师随口一句“今天很精神”，san值上升。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
}

function small(inc,inc_exp){
    r = Math.random()
    if (r<0.1){
        var newInc = document.createTextNode('通风橱乙醚泄漏:');
        var newInc_exp = document.createTextNode('乙醚不慎洒落，你立即断电转移热源，气味散去，所幸未造成实验事故。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
    else if (r<0.2){
        var newInc = document.createTextNode('油浴锅过热冒烟:');
        var newInc_exp = document.createTextNode('加热套温控元件未正确安装，硅油高温冒烟冒火，你第一时间断电并使用干粉灭火器扑灭。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
    else if (r<0.3){
        var newInc = document.createTextNode('手套箱水氧飙升:');
        var newInc_exp = document.createTextNode('由于你做实验时心不在焉，不慎打开了未抽换气的过渡舱，手套箱水氧含量过高报警，你受到导师批评。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
    else if (r<0.4){
        var newInc = document.createTextNode('钢瓶未固定倾倒:');
        var newInc_exp = document.createTextNode('由于你没有按规范检查固定钢瓶，某次实验时钢瓶不慎倾倒，所幸质量过硬仅砸碎一块地砖，你受到师兄批评。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
    else if (r<0.5){
        var newInc = document.createTextNode('反应瓶过夜炸裂:');
        var newInc_exp = document.createTextNode('你在开设反应时没有仔细分析反应是否会产生大量气体、是否会剧烈放热，反应瓶在过夜时炸裂，损坏通风橱防爆玻璃与隔板，受到学院通报批评。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
    else if (r<0.6){
        var newInc = document.createTextNode('冷却循环水漏进插座:');
        var newInc_exp = document.createTextNode('你未将排插规范固定在墙面上，冷凝水管老化渗水恰好漏进你放在实验台面上的排插，实验室跳闸。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
    else if (r<0.7){
        var newInc = document.createTextNode('淬灭反应事故:');
        var newInc_exp = document.createTextNode('你在使用甲醇淬灭硼氢化钠时，没有意识到磁子被沉淀卡死，加入甲醇后突然产生大量氢气，混合液喷发的到处都是。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
    else if (r<0.8){
        var newInc = document.createTextNode('同门帮你搬钢瓶:');
        var newInc_exp = document.createTextNode('你们都有足够的力量值，两人合力，轻松到位。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
    else if (r<0.9){
        var newInc = document.createTextNode('反应液喷溅:');
        var newInc_exp = document.createTextNode('他人的反应突然在你眼前喷溅，所幸你规范佩戴了护目镜，并且又有足够的敏捷值，没有受伤。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
    else {
        var newInc = document.createTextNode('色谱柱超压炸裂:');
        var newInc_exp = document.createTextNode('你使用手压泵进行柱层析，由于玻璃仪器老化，在你加压时柱子炸裂，被溶剂溅了一脸。所幸你规范佩戴了护目镜，没有受伤。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
}

function big(inc,inc_exp){
        r = Math.random()
    if (r<0.15){
        var newInc = document.createTextNode('冷却水管脱落:');
        var newInc_exp = document.createTextNode('由于夜间用水减少水压增大，同时你没有将冷却水量合理控制，过夜反应冷却水管脱落，水淹实验室，你被停实验两周。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
    else if (r<0.30){
        var newInc = document.createTextNode('叔丁基锂自燃:');
        var newInc_exp = document.createTextNode('你取用叔丁基锂所用的注射器忘记氮气抽排，在叔丁基锂自燃时你惊慌失措，不幸引燃了存放的有机溶剂，虽然没有造成人身伤亡与重大损失，但你仍被停实验两周。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
    else if (r<0.45){
        var newInc = document.createTextNode('封管反应爆炸:');
        var newInc_exp = document.createTextNode('你在封管中开设产生大量气体的反应导致爆炸，碎片打穿通风橱玻璃与两台旋蒸，你被停实验两周。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
    else if (r<0.60){
        var newInc = document.createTextNode('离心机未配平:');
        var newInc_exp = document.createTextNode('在使用大型离心机时，你忘记配平，离心机剧烈跳动后转子飞出击穿楼板，你被停实验两周。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
    else if (r<0.75){
        var newInc = document.createTextNode('没有安全检查:');
        var newInc_exp = document.createTextNode('你在某天晚上归心似箭，忘记进行安全检查就匆匆关闭实验室，水浴锅干烧引发烟雾报警器，你被停实验两周。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
    else if (r<0.85){
        var newInc = document.createTextNode('炎热的夏天:');
        var newInc_exp = document.createTextNode('天气太热，你多次穿短裤凉鞋进入实验室，未规范穿实验服与佩戴防护用具被发现，停实验两周。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
    else {
        var newInc = document.createTextNode('未按规定送测试样品:');
        var newInc_exp = document.createTextNode('由于你的疏忽造成了较大的事故，本周你被停实验。');
        document.getElementById(inc).replaceChild(newInc, document.getElementById(inc).firstChild);
        document.getElementById(inc_exp).replaceChild(newInc_exp,document.getElementById(inc_exp).firstChild);
    }
}

function ending(ending){
    r = Math.random()
    if(r<0.2){
        var newending = document.createTextNode('你开始重新思考与规划人生，你的人生是旷野，不只有一条出路。');
        document.getElementById(ending).replaceChild(newending, document.getElementById(ending).firstChild);
    }
    else if(r<0.8){
        var newending = document.createTextNode('实验室违规操作太多，被退学处理。');
        document.getElementById(ending).replaceChild(newending, document.getElementById(ending).firstChild);
    }
    else{
        var newending = document.createTextNode('恭喜你，你在博士期间完成数篇高质量论文，获得提前毕业的资格！');
        document.getElementById(ending).replaceChild(newending, document.getElementById(ending).firstChild);
    }
}

function op_plus() {
    count += 1;
    end = 0
    if (small_sum >= 6 || big_sum >= 2){
        end = 1
    }
    if (end===1){
        if (change[19]===0){
            ending("ending");
            change[19] = 1 
        }
        day20.style.display = "block";
        day20.style.opacity = 1;
        back.style.display = "block";
        back.style.margin = "auto";
    }
    if (day1.style.opacity < 1 && end === 0) {
        day1.style.opacity = parseFloat(day1.style.opacity) + 0.05;
    }
    if (day2.style.display === "none" && count > (time[0]+1)*interval && end === 0) {
        day2.style.display = "block";
        if (change[1]===0){
            r = Math.random()
            if(r<0.45){
                daily("inc1","inc1_exp");
            }
            else if(r<0.9){
                small("inc1","inc1_exp")
                small_sum += 1
            }
            else{
                big("inc1","inc1_exp")
                big_sum += 1
            }
            change[1] = 1;
        }
    }
    if (day2.style.opacity < 1 && count > time[1]*interval && end === 0) {
        day2.style.opacity = parseFloat(day2.style.opacity) + 0.05;
    }
    if (day3.style.display === "none" && count > (time[1]+1)*interval && end === 0) {
        day3.style.display = "block";
        if (change[2]===0){
            r = Math.random()
            if(r<0.45){
                daily("inc2","inc2_exp");
            }
            else if(r<0.9){
                small("inc2","inc2_exp")
                small_sum += 1
            }
            else{
                big("inc2","inc2_exp")
                big_sum += 1
            }
            change[2] = 1;
        }
    }
    if (day3.style.opacity < 1 && count > time[2]*interval && end === 0) {
        day3.style.opacity = parseFloat(day3.style.opacity) + 0.05;
    }
    if (day4.style.display === "none" && count > (time[2]+1)*interval && end === 0) {
        day4.style.display = "block";
        if (change[3]===0){
            r = Math.random()
            if(r<0.45){
                daily("inc3","inc3_exp");
            }
            else if(r<0.9){
                small("inc3","inc3_exp")
                small_sum += 1
            }
            else{
                big("inc3","inc3_exp")
                big_sum += 1
            }
            change[3] = 1;
        }
    }
    if (day4.style.opacity < 1 && count > time[3]*interval && end === 0) {
        day4.style.opacity = parseFloat(day4.style.opacity) + 0.05;
    }
    if (day5.style.display === "none" && count > (time[3]+1)*interval && end === 0) {
        day5.style.display = "block";
        if (change[4]===0){
            r = Math.random()
            if(r<0.55){
                daily("inc4","inc4_exp");
            }
            else if(r<0.9){
                small("inc4","inc4_exp")
                small_sum += 1
            }
            else{
                big("inc4","inc4_exp")
                big_sum += 1
            }
            change[4] = 1;
        }
    }
    if (day5.style.opacity < 1 && count > time[4]*interval && end === 0) {
        day5.style.opacity = parseFloat(day5.style.opacity) + 0.05;
    }
    if (day6.style.display === "none" && count > (time[4]+1)*interval && end === 0) {
        day6.style.display = "block";
        if (change[5]===0){
            r = Math.random()
            if(r<0.55){
                daily("inc5","inc5_exp");
            }
            else if(r<0.9){
                small("inc5","inc5_exp")
                small_sum += 1
            }
            else{
                big("inc5","inc5_exp")
                big_sum += 1
            }
            change[5] = 1;
        }
    }
    if (day6.style.opacity < 1 && count > time[5]*interval && end === 0) {
        day6.style.opacity = parseFloat(day6.style.opacity) + 0.05;
    }
    if (day7.style.display === "none" && count > (time[5]+1)*interval && end === 0) {
        day7.style.display = "block";
        if (change[6]===0){
            r = Math.random()
            if(r<0.55){
                daily("inc6","inc6_exp");
            }
            else if(r<0.9){
                small("inc6","inc6_exp")
                small_sum += 1
            }
            else{
                big("inc6","inc6_exp")
                big_sum += 1
            }
            change[6] = 1;
        }
    }
    if (day7.style.opacity < 1 && count > time[6]*interval && end === 0) {
        day7.style.opacity = parseFloat(day7.style.opacity) + 0.05;
    }
    if (day8.style.display === "none" && count > (time[6]+1)*interval && end === 0) {
        day8.style.display = "block";
        if (change[7]===0){
            r = Math.random()
            if(r<0.55){
                daily("inc7","inc7_exp");
            }
            else if(r<0.9){
                small("inc7","inc7_exp")
                small_sum += 1
            }
            else{
                big("inc7","inc7_exp")
                big_sum += 1
            }
            change[7] = 1;
        }
    }
    if (day8.style.opacity < 1 && count > time[7]*interval && end === 0) {
        day8.style.opacity = parseFloat(day8.style.opacity) + 0.05;
    }
    if (day9.style.display === "none" && count > (time[7]+1)*interval && end === 0) {
        day9.style.display = "block";
        if (change[8]===0){
            r = Math.random()
            if(r<0.55){
                daily("inc8","inc8_exp");
            }
            else if(r<0.9){
                small("inc8","inc8_exp")
                small_sum += 1
            }
            else{
                big("inc8","inc8_exp")
                big_sum += 1
            }
            change[8] = 1;
        }
    }
    if (day9.style.opacity < 1 && count > time[8]*interval && end === 0) {
        day9.style.opacity = parseFloat(day9.style.opacity) + 0.05;
    }
    if (day10.style.display === "none" && count > (time[8]+1)*interval && end === 0) {
        day10.style.display = "block";
        if (change[9]===0){
            r = Math.random()
            if(r<0.55){
                daily("inc9","inc9_exp");
            }
            else if(r<0.9){
                small("inc9","inc9_exp")
                small_sum += 1
            }
            else{
                big("inc9","inc9_exp")
                big_sum += 1
            }
            change[9] = 1;
        }
    }
    if (day10.style.opacity < 1 && count > time[9]*interval && end === 0) {
        day10.style.opacity = parseFloat(day10.style.opacity) + 0.05;
    }
    if (day11.style.display === "none" && count > (time[9]+1)*interval && end === 0) {
        day11.style.display = "block";
        if (change[10]===0){
            r = Math.random()
            if(r<0.55){
                daily("inc10","inc10_exp");
            }
            else if(r<0.9){
                small("inc10","inc10_exp")
                small_sum += 1
            }
            else{
                big("inc10","inc10_exp")
                big_sum += 1
            }
            change[10] = 1;
        }
    }
    if (day11.style.opacity < 1 && count > time[10]*interval && end === 0) {
        day11.style.opacity = parseFloat(day11.style.opacity) + 0.05;
    }
    if (day12.style.display === "none" && count > (time[10]+1)*interval && end === 0) {
        day12.style.display = "block";
        if (change[11]===0){
            r = Math.random()
            if(r<0.55){
                daily("inc11","inc11_exp");
            }
            else if(r<0.9){
                small("inc11","inc11_exp")
                small_sum += 1
            }
            else{
                big("inc11","inc11_exp")
                big_sum += 1
            }
            change[11] = 1;
        }
    }
    if (day12.style.opacity < 1 && count > time[11]*interval && end === 0) {
        day12.style.opacity = parseFloat(day12.style.opacity) + 0.05;
    }
    if (day13.style.display === "none" && count > (time[11]+1)*interval && end === 0) {
        day13.style.display = "block";
        if (change[12]===0){
            r = Math.random()
            if(r<0.55){
                daily("inc12","inc12_exp");
            }
            else if(r<0.9){
                small("inc12","inc12_exp")
                small_sum += 1
            }
            else{
                big("inc12","inc12_exp")
                big_sum += 1
            }
            change[12] = 1;
        }
    }
    if (day13.style.opacity < 1 && count > time[12]*interval && end === 0) {
        day13.style.opacity = parseFloat(day13.style.opacity) + 0.05;
    }
    if (day14.style.display === "none" && count > (time[12]+1)*interval && end === 0) {
        day14.style.display = "block";
        if (change[13]===0){
            r = Math.random()
            if(r<0.55){
                daily("inc13","inc13_exp");
            }
            else if(r<0.9){
                small("inc13","inc13_exp")
                small_sum += 1
            }
            else{
                big("inc13","inc13_exp")
                big_sum += 1
            }
            change[13] = 1;
        }
    }
    if (day14.style.opacity < 1 && count > time[13]*interval && end === 0) {
        day14.style.opacity = parseFloat(day14.style.opacity) + 0.05;
    }
    if (day15.style.display === "none" && count > (time[13]+1)*interval && end === 0) {
        day15.style.display = "block";
        if (change[14]===0){
            r = Math.random()
            if(r<0.55){
                daily("inc14","inc14_exp");
            }
            else if(r<0.9){
                small("inc14","inc14_exp")
                small_sum += 1
            }
            else{
                big("inc14","inc14_exp")
                big_sum += 1
            }
            change[14] = 1;
        }
    }
    if (day15.style.opacity < 1 && count > time[14]*interval && end === 0) {
        day15.style.opacity = parseFloat(day15.style.opacity) + 0.05;
    }
    if (day16.style.display === "none" && count > (time[14]+1)*interval && end === 0) {
        day16.style.display = "block";
        if (change[15]===0){
            r = Math.random()
            if(r<0.55){
                daily("inc15","inc15_exp");
            }
            else if(r<0.9){
                small("inc15","inc15_exp")
                small_sum += 1
            }
            else{
                big("inc15","inc15_exp")
                big_sum += 1
            }
            change[15] = 1;
        }
    }
    if (day16.style.opacity < 1 && count > time[15]*interval && end === 0) {
        day16.style.opacity = parseFloat(day16.style.opacity) + 0.05;
    }
    if (day17.style.display === "none" && count > (time[15]+1)*interval && end === 0) {
        day17.style.display = "block";
        if (change[16]===0){
            r = Math.random()
            if(r<0.55){
                daily("inc16","inc16_exp");
            }
            else if(r<0.9){
                small("inc16","inc16_exp")
                small_sum += 1
            }
            else{
                big("inc16","inc16_exp")
                big_sum += 1
            }
            change[16] = 1;
        }
    }
    if (day17.style.opacity < 1 && count > time[16]*interval && end === 0) {
        day17.style.opacity = parseFloat(day17.style.opacity) + 0.05;
    }
    if (day18.style.display === "none" && count > (time[16]+1)*interval && end === 0) {
        day18.style.display = "block";
        if (change[17]===0){
            r = Math.random()
            if(r<0.55){
                daily("inc17","inc17_exp");
            }
            else if(r<0.9){
                small("inc17","inc17_exp")
                small_sum += 1
            }
            else{
                big("inc17","inc17_exp")
                big_sum += 1
            }
            change[17] = 1;
        }
    }
    if (day18.style.opacity < 1 && count > time[17]*interval && end === 0) {
        day18.style.opacity = parseFloat(day18.style.opacity) + 0.05;
    }
    if (day19.style.display === "none" && count > (time[17]+1)*interval && end === 0) {
        day19.style.display = "block";
        if (change[18]===0){
            r = Math.random()
            if(r<0.55){
                daily("inc18","inc18_exp");
            }
            else if(r<0.9){
                small("inc18","inc18_exp")
                small_sum += 1
            }
            else{
                big("inc18","inc18_exp")
                big_sum += 1
            }
            change[18] = 1;
        }
    }
    if (day19.style.opacity < 1 && count > time[18]*interval && end === 0) {
        day19.style.opacity = parseFloat(day19.style.opacity) + 0.05;
    }
    if (day20.style.display === "none" && count > (time[17]+1)*interval && end === 0) {
        day20.style.display = "block";
        var newending = document.createTextNode('恭喜你，你通过了毕业答辩！')
        var newcomment = document.createTextNode('Congratulation!')
        document.getElementById("ending").replaceChild(newending, document.getElementById("ending").firstChild);
        document.getElementById("comment").replaceChild(newcomment, document.getElementById("comment").firstChild);
    }
    if (day20.style.opacity < 1 && count > time[19]*interval && end === 0) {
        day20.style.opacity = parseFloat(day20.style.opacity) + 0.05;
    }
    if (count > (time[19]+1)*interval) {
        back.style.display = "block";
        back.style.margin = "auto";
    }
}

back.onclick = function() {
    window.location.href = "../index.html";
}