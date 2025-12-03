const clc = require('cli-color')
const simpleReporter = {
  jasmineStarted: (suiteInfo) => {
      this.totalSpecs = suiteInfo.totalSpecsDefined
      if (this.totalSpecs) {
          console.log(clc.black.bold('[') + clc.blue.bold(`${this.totalSpecs}개`) + clc.black.bold(' 스펙을 테스트합니다]'))
      } else {
          console.log(clc.red.bold('정의된 스펙이 없습니다.'))

      }
      // console.log('[실행 결과] 스위트:', clc.blue.bold(`${this.totalSuites}개`))
  },
  suiteStarted: (result) => {
      if (!this.suites) {
          this.suites = [], this.suitesInfo = {}
      }
      const suiteName = result.description
      const fullName = result.fullName
      this.suites.push(suiteName)
      
      // 전체 이름에서 prefix를 찾는다.
      const prefix = fullName.replace(suiteName, '').trim()
      const indent =  (prefix.length > 0) ? 2 : 0
      this.suitesInfo[fullName] = { suiteName, indent }
      console.log(' '.repeat(indent), clc.green.bold(result.description) + ':')
      // console.log(JSON.stringify(result))
  },
  specStarted: (result) => {
    const specName = result.description
    const suiteName = result.fullName.replace(' ' + specName, '')
    const info = this.suitesInfo[suiteName]
    const indent = ' '.repeat(info.indent)
    console.log(indent, clc.green.bold('↳'), //clc.green(info.suiteName), 
                clc.blue.bold(specName));
  }, 
  specDone: (result) => {
    const specName = result.description
    const suiteName = result.fullName.replace(' ' + specName, '')
    const info = this.suitesInfo[suiteName]
    const indent = ' '.repeat(info.indent)
    const status = result.status === 'passed' ? clc.green.bold('💡성공') : null
    status && console.log(indent, clc.yellow('  ↳'), status);
    for(var i = 0; i < result.failedExpectations.length; i++) {
      const failMessage = result.failedExpectations[i].message
      const failStack = result.failedExpectations[i].stack.replace(`Error: ${failMessage}\n${indent}`, '')
      console.log(indent, ' ', clc.red.bold(failMessage.replace('Failed:', '❌실패:')));
      for (const line of failStack.split('\n')) {
          console.log(indent,' ', clc.red(line))
      }
    }
    // console.log(result.passedExpectations.length);
  },
  suiteDone: (result) => {
    const status = result.status === 'passed' ? clc.green.bold('💡성공') : clc.red.bold('❌실패')
    // console.log(' ↳', status);
    for(var i = 0; i < result.failedExpectations.length; i++) {
      console.log('Suite ' + result.failedExpectations[i].message);
      console.log(result.failedExpectations[i].stack);
    }
  },
  jasmineDone: (result) => {
    /*
    console.log('Finished suite: ' + result.overallStatus);
    for(var i = 0; i < result.failedExpectations.length; i++) {
      console.log('Global ' + result.failedExpectations[i].message);
      console.log(result.failedExpectations[i].stack);
    }
    */
  }
}

module.exports = {
    simpleReporter,
}