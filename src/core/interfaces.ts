export interface IResponse {
    data: {
      success: boolean
      message: string
      data: object
    },
}

export interface Customer {
  _id: string
  name: string
}

export interface WiFile {
  profile_pic_name: string,
  profile_pic: string
}

export interface Report {
  totalAmount: string,
  numberOfRides: number
}