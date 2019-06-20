type MyGenericType<T> = {
    data: T
}

type Example1 = MyGenericType<{ firstname: String }> //object type
//  are more explicit about the shape of the data
type Example2 = MyGenericType<number>//primitive type