import { useForm } from 'react-hook-form';
import * as z from "zod";
import { zodResolver } from '@hookform/resolvers/zod';

const formSchema = z.object({
    name: z.string().min(3,"Minimum length must be 3").max(20,"Max length must br 20"),
    age: z.coerce.number().min(10,"min age 10").max(20,"max age 80"),
    password: z.string().min(5,"Minimum length must be 5").max(20,"Max length must br 20"),

})
export default function Form(){

    const {register , handleSubmit ,formState: { errors }} = useForm({
        resolver: zodResolver(formSchema)
    });

    function submitForm(data){
        console.log(data);

    }
    console.log("render");


    return (
        <>
        <form onSubmit={handleSubmit(submitForm)}>
        <label htmlFor='first'> Name:</label>
        <input id="first" placeholder='Enter name' {...register('name')} ></input>
        {errors.name && <span>{errors.name.message}</span>}

        <label htmlFor='second'> Age:</label>
        <input id="second" placeholder='Enter Age' {...register('age')} ></input>
        {errors.age && <span>{errors.age.message}</span>}

        <label htmlFor='third'> Password:</label>
        <input id="third" placeholder='Enter third' {...register('password')} ></input>
        {errors.password && <span>{errors.password.message}</span>}
        <button>Submit</button>


        </form>

        
        </>
    );




}