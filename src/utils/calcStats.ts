export function calcWps(targetText:string,timeMs:number)  {
    const timeInSecond = timeMs / 1000;
    const wordCount = targetText.split(" ").length;
    const wps = (wordCount / timeInSecond) * 60;
    return {timeInSecond, wps}
}
