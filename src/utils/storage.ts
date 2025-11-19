export type Record = {
  time: number;
  wps: number;
  date: string;
};

const KEY = "typingRecords"

export const saveRecord = (record:Record):Record[] => {
    const saved = localStorage.getItem(KEY)
    const records:Record[] = saved? JSON.parse(saved):[];
    const updateRecords = [record,...records].sort((a, b) => b.wps - a.wps).slice(0,5);
    localStorage.setItem(KEY,JSON.stringify(updateRecords));
    return updateRecords;
}

export const getRecords = ():Record[] =>{
    const saved = localStorage.getItem(KEY)
    return saved? JSON.parse(saved):[];
}
