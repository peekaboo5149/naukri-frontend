// helpers/authenticate.ts
export const authenticate = async (email: string, password: string) => {
  return new Promise<{ code: number; message?: string; error?: any }>(
    (resolve, reject) => {
      setTimeout(() => {
        const random = Math.random()

        // Simulate random failures
        if (random < 0.2) {
          reject(new Error('Some web error'))
          return
        }

        // Simulate "email not found"
        if (random < 0.4) {
          resolve({
            code: 404,
            error: {
              field: 'email',
              message: 'Email not found',
            },
          })
          return
        }

        // Simulate "wrong password"
        if (random < 0.6) {
          resolve({
            code: 401,
            error: {
              field: 'password',
              message: 'Incorrect password',
            },
          })
          return
        }

        // Simulate "root error"
        if (random < 0.8) {
          resolve({
            code: 500,
            error: {
              field: 'root',
              message: 'Something went wrong',
            },
          })
          return
        }

        // Success
        resolve({
          code: 200,
          message: `Success [${email} : ${password}]`,
        })
      }, 3000)
    }
  )
}
