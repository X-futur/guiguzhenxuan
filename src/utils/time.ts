// 获取当前时间，并返回上下午晚上信息的函数
export const getCurrentTime = () => {
  let message = ''
  const hours = new Date().getHours()
  if (hours >= 6 && hours < 12) {
    message = '上午'
  } else if (hours >= 12 && hours < 18) {
    message = '下午'
  } else {
    message = '晚上'
  }

  return message
}
